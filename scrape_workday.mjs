import { chromium } from 'playwright';

async function scrapeWorkday(url) {
  const browser = await chromium.launch({ 
    headless: true, 
    args: ['--ignore-certificate-errors'] 
  });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(5000); 
    
    // Workday extraction
    const jd = await page.evaluate(() => {
      // Common Workday JD container
      const container = document.querySelector('[data-automation-id="jobPostingDescription"]') || 
                        document.querySelector('.WD6R') || 
                        document.body;
      return container.innerText;
    });
    
    return jd;
  } catch (err) {
    return "Error: " + err.message;
  } finally {
    await browser.close();
  }
}

const url = process.argv[2];
scrapeWorkday(url).then(jd => {
  console.log(jd);
});
