import { NextResponse } from 'next/server';
import { generateFileInsights } from '@/lib/ai-service';
import fs from 'fs';

export async function POST(req: Request) {
  try {
    const { filePath } = await req.json();
    
    if (!filePath || !fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    const content = fs.readFileSync(filePath, 'utf-8');
    const filename = filePath.split(/[\\/]/).pop() || 'unknown';
    
    const insights = await generateFileInsights(filename, content);
    
    return NextResponse.json(insights);
  } catch (error) {
    console.error('Insight generation failed:', error);
    return NextResponse.json({ error: 'Failed to generate insights' }, { status: 500 });
  }
}
