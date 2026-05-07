import { chromium } from 'playwright';

async function extractJD(url) {
  const browser = await chromium.launch({ 
    headless: true, 
    args: ['--ignore-certificate-errors', '--no-sandbox'] 
  });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();
  try {
    console.log(`Navigating to ${url}...`);
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    // Some sites take longer to render the JD content
    await page.waitForTimeout(5000); 
    
    // Generic extraction logic
    const content = await page.evaluate(() => {
      // Try common JD selectors
      const selectors = [
        '[data-automation-id="jobPostingDescription"]', // Workday
        '.job-description',
        '.description',
        '#job-description',
        '.jd-content',
        'main',
        'article'
      ];
      
      for (const selector of selectors) {
        const el = document.querySelector(selector);
        if (el && el.innerText.length > 200) return el.innerText;
      }
      
      return document.body.innerText; // Fallback
    });
    
    return content;
  } catch (err) {
    return "Error extracting JD: " + err.message;
  } finally {
    await browser.close();
  }
}

const url = process.argv[2];
if (!url) {
  console.error("Please provide a URL");
  process.exit(1);
}

extractJD(url).then(jd => {
  console.log(jd);
});
