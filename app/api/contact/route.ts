import type { NextRequest } from 'next/server';
import { handleEnquirySubmission } from '@/lib/enquiry-handler';

export async function POST(req: NextRequest) {
  return handleEnquirySubmission(req, 'contact');
}
