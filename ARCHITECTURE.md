# ThunderMail Benchmark Architecture

## Test Setup Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Benchmark Test Runner                     │
│                      (benchmark.js)                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Sends 10 emails to each
                              ▼
        ┌─────────────────────┴─────────────────────┐
        │                                            │
        ▼                                            ▼
┌──────────────────┐                      ┌──────────────────┐
│  Deployed API    │                      │   Local API      │
│   (Vercel)       │                      │  (localhost)     │
├──────────────────┤                      ├──────────────────┤
│ thundermail      │                      │ thundermail-web  │
│ .vercel.app      │                      │ :3000            │
│                  │                      │                  │
│ • Edge Functions │                      │ • Next.js Dev    │
│ • Global CDN     │                      │ • Direct Access  │
│ • Production     │                      │ • No CDN         │
└──────────────────┘                      └──────────────────┘
        │                                            │
        │                                            │
        └─────────────────────┬─────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Email Service   │
                    │   (Gmail API)    │
                    └──────────────────┘
```

## What's Being Compared

### Architecture 1: Deployed (Vercel)
```
User → API Key → Vercel Edge → Rate Limit → Auth → DB → Email Queue → Gmail
                    ↓
              Global CDN
              Cold Starts
              Network Latency
```

### Architecture 2: Local
```
User → API Key → localhost:3000 → Rate Limit → Auth → DB → Email Queue → Gmail
                    ↓
              No CDN
              No Cold Starts
              Local Network
```

## Key Differences

| Aspect | Deployed | Local |
|--------|----------|-------|
| **Network** | Internet → Vercel Edge | localhost |
| **Cold Starts** | Yes (serverless) | No (always warm) |
| **CDN** | Global edge network | None |
| **Environment** | Production | Development |
| **Latency** | Variable (geographic) | Minimal (local) |
| **Overhead** | Vercel platform | Direct Node.js |

## Test Flow

1. **Benchmark starts** → Sends 10 emails to deployed API
2. **Wait 2 seconds** between each request
3. **Measure** response time, success rate
4. **Repeat** for local API
5. **Compare** all metrics
6. **Generate** markdown report

## Metrics Collected Per Request

```javascript
{
  emailNumber: 1,
  success: true,
  duration: 245,        // milliseconds
  status: 200,
  timestamp: "2026-02-28T20:30:00.000Z"
}
```

## Final Report Includes

- ✅ Success rates
- ⏱️ Response time statistics (avg, min, max, median)
- 📊 Detailed per-request logs
- 🏆 Winner determination
- 📈 Performance analysis

---

**The Goal:** Determine if direct local API access performs better than 
the deployed Vercel architecture for email sending operations.
