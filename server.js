// server.js - Automated Twitter Bot using Selenium
import express from "express";
import dotenv from "dotenv";
import cron from "node-cron";
import { Builder, By, Key, until } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

dotenv.config();

const app = express();
app.use(express.json());

// === TWEET MESSAGES ===
const messages = [
  "🚀 Automated posting is live!",
  "✨ This tweet was posted automatically",
  "🤖 Bot posting with Selenium",
  "⚡ Automation at its finest!",
  "🎯 Scheduled tweet #" + Date.now(),
  "💡 Never miss a post with automation",
  "🔥 Consistent content, zero effort",
  "📱 Your automated social media manager"
];

// === SELENIUM TWITTER BOT ===
async function postTweet(customMessage = null) {
  const content = customMessage || messages[Math.floor(Math.random() * messages.length)];
  let driver;

  try {
    console.log(`\n🔄 Starting browser for tweet: "${content}"`);

    // Setup Chrome options
    const options = new chrome.Options();
    options.addArguments('--disable-blink-features=AutomationControlled');
    options.addArguments('--disable-dev-shm-usage');
    options.addArguments('--no-sandbox');
    
    // Uncomment for headless mode (runs without visible browser)
    // options.addArguments('--headless');
    
    // Set user agent to avoid detection
    options.addArguments('user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

    // Initialize driver
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();

    console.log("✅ Browser initialized");

    // Navigate to Twitter login
    await driver.get("https://twitter.com/i/flow/login");
    await driver.sleep(3000);

    console.log("📝 Logging in...");

    // Enter username/email
    const usernameInput = await driver.wait(
      until.elementLocated(By.css('input[autocomplete="username"]')),
      10000
    );
    await usernameInput.sendKeys(process.env.TWITTER_USERNAME);
    await usernameInput.sendKeys(Key.RETURN);
    await driver.sleep(2000);

    // Check if phone/email verification is needed (Twitter sometimes asks)
    try {
      const unusualActivity = await driver.findElements(By.xpath("//*[contains(text(), 'unusual')]"));
      if (unusualActivity.length > 0) {
        console.log("⚠️  Unusual activity detected - entering phone/email");
        const verificationInput = await driver.findElement(By.css('input[data-testid="ocfEnterTextTextInput"]'));
        await verificationInput.sendKeys(process.env.TWITTER_PHONE || process.env.TWITTER_EMAIL);
        await verificationInput.sendKeys(Key.RETURN);
        await driver.sleep(2000);
      }
    } catch (e) {
      // No verification needed
    }

    // Enter password
    const passwordInput = await driver.wait(
      until.elementLocated(By.css('input[name="password"]')),
      10000
    );
    await passwordInput.sendKeys(process.env.TWITTER_PASSWORD);
    await passwordInput.sendKeys(Key.RETURN);
    await driver.sleep(4000);

    console.log("✅ Logged in successfully");

    // Wait for home page to load
    await driver.wait(until.urlContains('home'), 10000);
    console.log("📍 On home page");

    // Find and click the tweet compose box
    const tweetBox = await driver.wait(
      until.elementLocated(By.css('div[data-testid="tweetTextarea_0"]')),
      10000
    );
    await tweetBox.click();
    await driver.sleep(1000);

    // Type the tweet
    await tweetBox.sendKeys(content);
    console.log("✍️  Tweet typed");
    await driver.sleep(1500);

    // Click the Post button
    const postButton = await driver.findElement(
      By.css('button[data-testid="tweetButtonInline"]')
    );
    await postButton.click();
    
    console.log("📤 Post button clicked");
    await driver.sleep(3000);

    console.log(`✅ TWEET POSTED: "${content}"`);
    
    return { 
      success: true, 
      content, 
      timestamp: new Date().toISOString() 
    };

  } catch (err) {
    console.error("❌ TWEET FAILED:", err.message);
    return { 
      success: false, 
      error: err.message,
      content 
    };
  } finally {
    // Always close the browser
    if (driver) {
      await driver.quit();
      console.log("🔒 Browser closed\n");
    }
  }
}

// === CRON SCHEDULES ===
// Post every hour at minute 0
cron.schedule("0 * * * *", () => {
  console.log("⏰ Hourly tweet triggered at", new Date().toLocaleString());
  postTweet();
});

// Alternative schedules (uncomment to use):

// Post every 30 minutes
// cron.schedule("*/30 * * * *", () => {
//   console.log("⏰ 30-minute tweet triggered");
//   postTweet();
// });

// Post every 2 hours
// cron.schedule("0 */2 * * *", () => {
//   console.log("⏰ 2-hour tweet triggered");
//   postTweet();
// });

// Post twice daily at 9 AM and 6 PM
// cron.schedule("0 9,18 * * *", () => {
//   console.log("⏰ Daily scheduled tweet");
//   postTweet();
// });

// Post every weekday at 10 AM
// cron.schedule("0 10 * * 1-5", () => {
//   console.log("⏰ Weekday morning tweet");
//   postTweet();
// });

// === API ENDPOINTS ===

// Manual trigger endpoint
app.post("/trigger", async (req, res) => {
  const { message } = req.body;
  console.log("🎯 Manual trigger received");
  
  // Don't wait for tweet to complete - respond immediately
  postTweet(message || null);
  
  res.json({ 
    success: true, 
    message: "Tweet process started",
    content: message || "random"
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ 
    status: "LIVE",
    time: new Date().toISOString(),
    schedule: "Every hour on the hour"
  });
});

// Get current schedule info
app.get("/schedule", (req, res) => {
  res.json({
    schedules: [
      { 
        frequency: "Hourly", 
        cron: "0 * * * *", 
        description: "Posts every hour at minute 0",
        nextRun: getNextHourlyRun()
      }
    ],
    totalMessages: messages.length,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
});

// Helper function to calculate next run
function getNextHourlyRun() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(now.getHours() + 1);
  next.setMinutes(0);
  next.setSeconds(0);
  return next.toISOString();
}

// === START SERVER ===
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`🤖 TWITTER SELENIUM BOT LIVE`);
  console.log(`${"=".repeat(50)}`);
  console.log(`🌐 Server: http://localhost:${PORT}`);
  console.log(`\n📍 Endpoints:`);
  console.log(`   POST /trigger      - Manually post a tweet`);
  console.log(`   GET  /health       - Check bot status`);
  console.log(`   GET  /schedule     - View posting schedule`);
  console.log(`\n⏰ Automated posting: Every hour at minute 0`);
  console.log(`⏰ Next tweet: ${getNextHourlyRun()}`);
  console.log(`\n✨ Bot is ready and waiting...`);
  console.log(`${"=".repeat(50)}\n`);
});