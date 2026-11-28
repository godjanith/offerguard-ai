import axios from 'axios';
import { DomainInfo } from '../types/scan.js';

export const getDomainIntelligence = async (rawUrlOrDomain: string): Promise<DomainInfo> => {
  let hostname = rawUrlOrDomain.trim();
  let isHttps = false;

  try {
    if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
      const parsed = new URL(hostname);
      hostname = parsed.hostname;
      isHttps = parsed.protocol === 'https:';
    } else {
      // Default to checking if URL structure provided
      hostname = hostname.split('/')[0];
    }
  } catch {
    // keep hostname as-is
  }

  // Extract base apex domain (e.g. careers.example.com -> example.com)
  const parts = hostname.split('.').filter(Boolean);
  const apexDomain = parts.length >= 2 ? parts.slice(-2).join('.') : hostname;

  const defaultUnavailable: DomainInfo = {
    domain: apexDomain || hostname,
    isHttps,
    ageDays: null,
    ageFormatted: 'Domain age unavailable',
    status: 'UNAVAILABLE'
  };

  if (!apexDomain || apexDomain.includes('localhost') || /^(\d{1,3}\.){3}\d{1,3}$/.test(apexDomain)) {
    return defaultUnavailable;
  }

  try {
    // Query official RDAP bootstrap endpoint via rdap.org
    const rdapUrl = `https://rdap.org/domain/${encodeURIComponent(apexDomain)}`;
    const response = await axios.get(rdapUrl, {
      timeout: 3500, // 3.5s timeout prevents pipeline stalls
      headers: {
        'Accept': 'application/rdap+json, application/json'
      }
    });

    const events: Array<{ eventAction: string; eventDate: string }> = response.data?.events || [];
    const registrationEvent = events.find(
      (e) => e.eventAction === 'registration' || e.eventAction === 'created'
    );

    if (!registrationEvent || !registrationEvent.eventDate) {
      return defaultUnavailable;
    }

    const createdDate = new Date(registrationEvent.eventDate);
    const now = new Date();
    const ageDiffMs = now.getTime() - createdDate.getTime();
    const ageDays = Math.max(0, Math.floor(ageDiffMs / (1000 * 60 * 60 * 24)));

    let status: DomainInfo['status'] = 'ESTABLISHED';
    if (ageDays < 30) {
      status = 'VERY_NEW';
    } else if (ageDays < 180) {
      status = 'RECENT';
    }

    let ageFormatted = `${ageDays} days old`;
    if (ageDays > 365) {
      const years = (ageDays / 365).toFixed(1);
      ageFormatted = `${years} years old (${ageDays} days)`;
    } else if (ageDays > 30) {
      const months = Math.floor(ageDays / 30);
      ageFormatted = `${months} month${months > 1 ? 's' : ''} old (${ageDays} days)`;
    }

    return {
      domain: apexDomain,
      isHttps,
      ageDays,
      ageFormatted,
      status,
      createdDate: registrationEvent.eventDate,
      registrar: response.data?.port43 || response.data?.notices?.[0]?.title
    };
  } catch (err) {
    // RDAP unavailable or registry not exposing RDAP data; never fabricate data
    return defaultUnavailable;
  }
};