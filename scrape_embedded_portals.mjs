import { chromium } from 'playwright';

async function scrapePortal(page, url, company) {
  try {
    console.log('Scraping ' + company + ' at ' + url + '...');
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(7000); // More time for SPAs like Eightfold
    
    const links = await page.evaluate(() => {
      const results = [];
      document.querySelectorAll('a').forEach(a => {
        const text = a.innerText.trim();
        if (text.length > 5 && text.length < 150) {
          const lowerText = text.toLowerCase();
          if ((lowerText.includes('embedded') || lowerText.includes('firmware') || lowerText.includes('software engineer') || lowerText.includes('systems engineer')) && 
              (lowerText.includes('bangalore') || lowerText.includes('bengaluru') || lowerText.includes('india') || !lowerText.includes('office'))) {
             results.push({ title: text, url: a.href });
          }
        }
      });
      return results;
    });
    
    return links.map(l => ({ ...l, company: company }));
  } catch (err) {
    console.error('Error scraping ' + company + ': ' + err.message);
    return [];
  }
}

async function main() {
  const browser = await chromium.launch({ 
    headless: true, 
    args: ['--ignore-certificate-errors'] 
  });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const results = [];
  
  const portals = [
    { name: 'Qualcomm', url: 'https://careers.qualcomm.com/careers?query=Embedded%20Software%20Engineer&location=Bangalore' },
    { name: 'NXP', url: 'https://nxp.wd3.myworkdayjobs.com/en-US/careers?locationCountry=bc33aa3152ec42d4995f4791a106ed09&q=Embedded' },
    { name: 'STMicroelectronics', url: 'https://st.eightfold.ai/careers?query=Embedded&location=Bangalore' },
    { name: 'Renesas', url: 'https://careers.renesas.com/search/?q=Embedded&location=Bengaluru' },
    { name: 'Microchip', url: 'https://careers.microchip.com/search/?q=Embedded&locationsearch=Bangalore' },
    { name: 'Intel', url: 'https://jobs.intel.com/en/search-jobs/Bangalore%2C%20India/Embedded/596/4/2130037-1277333-1277333/12x97194/77x59456/50/2' }
  ];
  
  for (const portal of portals) {
    const page = await context.newPage();
    const jobs = await scrapePortal(page, portal.url, portal.name);
    results.push(...jobs);
    await page.close();
  }
  
  const uniqueJobs = Array.from(new Set(results.map(j => j.url)))
    .map(url => results.find(j => j.url === url));

  console.log(JSON.stringify(uniqueJobs, null, 2));
  await browser.close();
}

main();
