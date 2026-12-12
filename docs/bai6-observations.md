# Bai 6 - observed results, 2026-12-12 (UTC+7)
Compose k6: 540/540 successful, p95 39.19 ms, errors 0%, 7.653973 req/s, max 10 VUs.
Local incident: stop requested 11:30:18; start 11:34:35; HTTP 200 11:34:38; Prometheus UP restored.
Cloud incident: T0 11:37:44; first probe started 11:37:55 returned 503; first external detection 11:40:05; confirmed 11:41:05; email sent 11:41:07; HTTP 200 observed 11:44:44; external resolution 11:46:11.
MTTD (email sent minus T0): 3m23s. MTTR (observed HTTP 200 minus T0): 7m.
Vercel k6: not yet measured. Uptime 24h: insufficient observation period.
Status page: https://stats.uptimerobot.com/oviftvt7cN
Incident: https://dashboard.uptimerobot.com/incidents/390000084105980641
Atlas network access is temporary, expires after 6h; not a long-term production configuration.
