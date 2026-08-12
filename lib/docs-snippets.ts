export const API_BASE_URL = "https://api.quiivi.com/v1";

export const authSnippet = `curl ${API_BASE_URL}/messages \\
  -H "Authorization: Bearer qvi_live_9f4c2a7b1e8d3056"`;

export const smsResponse = `{
  "id": "msg_2xK9f4Qe",
  "object": "message",
  "status": "sent",
  "to": "+33612345678",
  "from": "36180",
  "route": "standard",
  "type": "sms",
  "segments": 1,
  "encoding": "GSM-7",
  "cost": 0.045,
  "flow_id": "flw_7a2c",
  "created_at": "2026-08-12T09:41:02Z"
}`;

export const mmsResponse = `{
  "id": "msg_6bT1nQ8v",
  "object": "message",
  "status": "sent",
  "to": "+33612345678",
  "from": "36180",
  "route": "standard",
  "type": "mms",
  "media_url": "https://cdn.example.com/promo.jpg",
  "cost": 0.12,
  "created_at": "2026-08-12T09:44:19Z"
}`;

export const inboundRequest = `curl ${API_BASE_URL}/conversations \\
  -H "Authorization: Bearer $QUIIVI_API_KEY"`;

export const inboundResponse = `{
  "object": "list",
  "data": [
    {
      "id": "conv_5m1x",
      "contact": "+33698324710",
      "channel": "sms_standard",
      "unread": 2,
      "last_message": {
        "id": "msg_9wq2",
        "direction": "inbound",
        "status": "received",
        "body": "OUI",
        "received_at": "2026-08-12T18:32:11Z"
      }
    }
  ],
  "has_more": false
}`;

export const webhookPayload = `{
  "id": "evt_4kd8",
  "type": "message.delivered",
  "created_at": "2026-08-12T09:41:07Z",
  "data": {
    "id": "msg_2xK9f4Qe",
    "to": "+33612345678",
    "route": "standard",
    "status": "delivered",
    "segments": 1,
    "delivered_at": "2026-08-12T09:41:07Z"
  }
}`;

export const signatureSnippet = `import crypto from "node:crypto";

const signature = req.headers["x-quiivi-signature"];
const expected = crypto
  .createHmac("sha256", process.env.QUIIVI_WEBHOOK_SECRET)
  .update(req.rawBody)
  .digest("hex");

if (signature !== expected) {
  return res.status(400).send("invalid signature");
}`;

export const errorResponse = `{
  "error": {
    "status": 422,
    "code": "route_not_allowed",
    "message": "A custom sender ID requires the premium route.",
    "param": "from"
  }
}`;
