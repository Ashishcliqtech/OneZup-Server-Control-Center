# OneZup Server Control Center
React + Vite dashboard to start and stop an EC2 server. It reports success only when the status API confirms the state.

## Setup (Node 20+)
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev              # http://localhost:5173
    npm test
    npm run build            # output in dist/

## Configure
Set the URLs in `.env`, then restart or rebuild. **VITE_STATUS_API_URL is required**: without it START and STOP stay disabled.
Change `VITE_START_METHOD` / `VITE_STOP_METHOD` if API Gateway does not use POST.

## Status API
GET must return `{"instanceId":"i-...","state":"running","timestamp":"...","launchTime":"..."}` (`launchTime` is optional, used for uptime).
Sample Python Lambda (proxy integration; set env INSTANCE_ID and ALLOWED_ORIGIN; grant `ec2:DescribeInstances`):

```python
import os, json, boto3, datetime
ec2 = boto3.client("ec2", region_name="ap-south-1")
def lambda_handler(event, context):
    i = ec2.describe_instances(InstanceIds=[os.environ["INSTANCE_ID"]])["Reservations"][0]["Instances"][0]
    return {"statusCode": 200,
            "headers": {"Access-Control-Allow-Origin": os.environ["ALLOWED_ORIGIN"]},
            "body": json.dumps({"instanceId": i["InstanceId"], "state": i["State"]["Name"],
                "launchTime": i["LaunchTime"].isoformat(),
                "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat()})}
```

## Security: do this before deploying
This app has **no login**. "Admin" is only a label, and API URLs are visible in the built JavaScript.
If the START/STOP APIs have no authorizer, anyone with the URL can control the server.
Add a Cognito or Lambda authorizer to all three APIs, add sign-in and send the token from `src/services/serverApi.js`, check the admin role server-side, and restrict CORS to your domain (CORS is not authentication).

## CORS
Allow your app's origin and the GET, POST and OPTIONS methods.

## Deploy
Upload `dist/` to S3 with CloudFront, or to Amplify, Vercel or Netlify, over HTTPS. Set the VITE variables in the build settings.
