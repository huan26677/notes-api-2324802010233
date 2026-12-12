import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
  stages: [
    { duration: '20s', target: 10 },
    { duration: '40s', target: 10 },
    { duration: '10s', target: 0 }
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99']
  }
};
const BASE = __ENV.BASE_URL || 'http://localhost:3000';
if (!__ENV.TOKEN) throw new Error('TOKEN is required');
export default function () {
  const res = http.get(BASE + '/notes', {
    headers: { Authorization: 'Bearer ' + __ENV.TOKEN }
  });
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(1);
}
