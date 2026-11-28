import axios from 'axios';
import type { ScanRequest, ScanResult } from '../types/scan';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const scanOffer = async (payload: ScanRequest): Promise<ScanResult> => {
  const response = await axios.post<{ success: boolean; scan: ScanResult }>(
    `${API_BASE_URL}/scan`,
    payload,
    {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 20000
    }
  );

  if (!response.data.success || !response.data.scan) {
    throw new Error('Analysis failed or returned invalid scan data.');
  }

  return response.data.scan;
};