#!/usr/bin/env node
/**
 * 使用 Puppeteer 自动检查 Service Worker 状态
 * 需要先安装: npm install puppeteer
 */

const puppeteer = require('puppeteer');

async function checkServiceWorker() {
  console.log('🚀 启动浏览器检查 Service Worker...\n');
  
  let browser;
  try {
    // 启动浏览器，忽略证书错误（用于本地开发）
    browser = await puppeteer.launch({
      headless: false, // 显示浏览器窗口
      args: ['--ignore-certificate-errors', '--ignore-certificate-errors-spki-list'],
      ignoreHTTPSErrors: true,
    });
    
    const page = await browser.newPage();
    
    // 监听控制台消息
    page.on('console', msg => {
      const type = msg.type();
      const text = msg.text();
      if (type === 'error') {
        console.error(`   ❌ ${text}`);
      } else if (text.includes('Service Worker')) {
        console.log(`   ℹ️  ${text}`);
      }
    });
    
    console.log('📱 访问 https://localhost...');
    await page.goto('https://localhost', {
      waitUntil: 'networkidle2',
      timeout: 30000,
    });
    
    console.log('✅ 页面加载完成\n');
    
    // 等待 Service Worker 注册
    console.log('⏳ 等待 Service Worker 注册...');
    await page.waitForTimeout(3000);
    
    // 检查 Service Worker
    console.log('\n=== Service Worker 检查 ===\n');
    
    const swInfo = await page.evaluate(async () => {
      const result = {
        supported: 'serviceWorker' in navigator,
        registered: false,
        scope: null,
        state: null,
        scriptURL: null,
        caches: [],
      };
      
      if (!result.supported) {
        return result;
      }
      
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        
        if (registration) {
          result.registered = true;
          result.scope = registration.scope;
          
          if (registration.active) {
            result.state = 'activated';
            result.scriptURL = registration.active.scriptURL;
          } else if (registration.installing) {
            result.state = 'installing';
            result.scriptURL = registration.installing.scriptURL;
          } else if (registration.waiting) {
            result.state = 'waiting';
            result.scriptURL = registration.waiting.scriptURL;
          }
        }
        
        // 检查缓存
        const cacheNames = await caches.keys();
        result.caches = cacheNames.map(name => ({
          name,
          isWorkbox: name.includes('workbox') || 
                    name.includes('precache') ||
                    ['images-cache', 'static-resources', 'api-cache', 'tensorflow-cache'].includes(name),
        }));
        
        // 获取每个缓存的条目数
        for (let i = 0; i < result.caches.length; i++) {
          const cache = await caches.open(result.caches[i].name);
          const keys = await cache.keys();
          result.caches[i].entryCount = keys.length;
        }
        
      } catch (error) {
        result.error = error.message;
      }
      
      return result;
    });
    
    // 显示结果
    if (!swInfo.supported) {
      console.log('❌ 浏览器不支持 Service Worker');
    } else {
      console.log('✅ 浏览器支持 Service Worker\n');
      
      if (swInfo.registered) {
        console.log('✅ Service Worker 已注册');
        console.log(`📍 Scope: ${swInfo.scope}`);
        console.log(`📍 Script URL: ${swInfo.scriptURL}`);
        
        const expectedScope = 'https://localhost/';
        if (swInfo.scope === expectedScope) {
          console.log(`✅ Scope 正确: ${expectedScope}`);
        } else {
          console.log(`⚠️  Scope 不匹配: ${swInfo.scope} (期望: ${expectedScope})`);
        }
        
        if (swInfo.state === 'activated') {
          console.log('✅ 状态: activated');
        } else {
          console.log(`⏳ 状态: ${swInfo.state}`);
        }
        
        if (swInfo.error) {
          console.log(`❌ 错误: ${swInfo.error}`);
        }
      } else {
        console.log('❌ Service Worker 未注册');
        if (swInfo.error) {
          console.log(`   错误: ${swInfo.error}`);
        }
      }
    }
    
    // 检查 Cache Storage
    console.log('\n=== Cache Storage 检查 ===\n');
    
    if (swInfo.caches.length === 0) {
      console.log('⚠️  没有找到缓存条目');
      console.log('💡 提示: 可能需要刷新页面或等待 Service Worker 缓存资源');
    } else {
      console.log(`📦 找到 ${swInfo.caches.length} 个缓存:\n`);
      
      swInfo.caches.forEach(cache => {
        const icon = cache.isWorkbox ? '✅' : '📦';
        console.log(`${icon} ${cache.name}`);
        console.log(`   条目数量: ${cache.entryCount}`);
        if (cache.isWorkbox) {
          console.log(`   ✅ 这是 Workbox 缓存`);
        }
        console.log('');
      });
      
      const workboxCaches = swInfo.caches.filter(c => c.isWorkbox);
      if (workboxCaches.length > 0) {
        console.log(`✅ 找到 ${workboxCaches.length} 个 Workbox 缓存`);
      }
    }
    
    // 总结
    console.log('\n' + '='.repeat(50));
    console.log('\n📋 检查总结:\n');
    
    const checks = {
      '浏览器支持': swInfo.supported,
      'Service Worker 已注册': swInfo.registered,
      'Scope 正确': swInfo.scope === 'https://localhost/',
      '状态为 activated': swInfo.state === 'activated',
      '有 Workbox 缓存': swInfo.caches.some(c => c.isWorkbox),
    };
    
    Object.entries(checks).forEach(([check, passed]) => {
      console.log(`${passed ? '✅' : '❌'} ${check}`);
    });
    
    console.log('\n💡 浏览器窗口将保持打开 10 秒，您可以手动检查');
    console.log('   或者按 Ctrl+C 立即关闭\n');
    
    // 保持浏览器打开一段时间，让用户查看
    await page.waitForTimeout(10000);
    
  } catch (error) {
    console.error('\n❌ 检查过程中出错:', error.message);
    if (error.message.includes('net::ERR_CERT_AUTHORITY_INVALID')) {
      console.error('\n💡 提示: 证书错误，但 Puppeteer 应该已忽略');
    }
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// 检查是否安装了 puppeteer
try {
  require.resolve('puppeteer');
  checkServiceWorker().catch(console.error);
} catch (e) {
  console.error('❌ Puppeteer 未安装');
  console.log('\n💡 请先安装 Puppeteer:');
  console.log('   npm install puppeteer\n');
  console.log('或者使用其他方法检查:');
  console.log('   1. 访问 https://localhost/check-sw.html');
  console.log('   2. 在浏览器控制台运行检查代码');
  console.log('   3. 使用 Chrome DevTools → Application → Service Workers\n');
  process.exit(1);
}

