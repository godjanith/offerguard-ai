import { Request, Response, NextFunction } from 'express';

const MAX_TEXT_LENGTH = 15000; // Limit to 15,000 chars to prevent ReDoS / payload exhaustion
const MAX_URL_LENGTH = 2048;

export const validateScanInput = (req: Request, res: Response, next: NextFunction) => {
  const { text, url } = req.body;

  if (!text && !url) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'MISSING_INPUT',
        message: 'Please provide either job offer text or a job posting URL.'
      }
    });
  }

  if (text) {
    if (typeof text !== 'string') {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_TYPE', message: 'Offer text must be a string.' }
      });
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'PAYLOAD_TOO_LARGE',
          message: `Text exceeds maximum allowed length of ${MAX_TEXT_LENGTH} characters.`
        }
      });
    }
  }

  if (url) {
    if (typeof url !== 'string') {
      return res.status(400).json({
        success: false,
        error: { code: 'INVALID_TYPE', message: 'URL must be a string.' }
      });
    }

    if (url.length > MAX_URL_LENGTH) {
      return res.status(400).json({
        success: false,
        error: { code: 'URL_TOO_LONG', message: 'URL exceeds maximum allowable length.' }
      });
    }

    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'UNSAFE_PROTOCOL',
            message: 'Only HTTP and HTTPS URLs are permitted.'
          }
        });
      }
    } catch {
      return res.status(400).json({
        success: false,
        error: { code: 'MALFORMED_URL', message: 'The provided URL is invalid.' }
      });
    }
  }

  return next();
};