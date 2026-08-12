export interface SnippetOptions {
  to?: string;
  body?: string;
  route?: "standard" | "premium";
  senderId?: string;
  type?: "sms" | "mms";
  imageUrl?: string;
}

const DEFAULTS = {
  to: "+33612345678",
  body: "Your verification code is 493 021",
  route: "standard" as "standard" | "premium",
  type: "sms" as "sms" | "mms",
};

function resolve(options: SnippetOptions = {}) {
  const to = options.to || DEFAULTS.to;
  const body = options.body || DEFAULTS.body;
  const route = options.route || DEFAULTS.route;
  const type = options.type || DEFAULTS.type;
  const senderId =
    route === "premium" ? options.senderId || "QUIIVI" : undefined;
  const imageUrl =
    type === "mms"
      ? options.imageUrl || "https://example.com/promo.jpg"
      : undefined;
  return { to, body, route, type, senderId, imageUrl };
}

const esc = (value: string) => value.replace(/"/g, '\\"');

export function curlSnippet(options?: SnippetOptions): string {
  const { to, body, route, senderId, imageUrl } = resolve(options);
  return [
    `curl -X POST https://api.quiivi.com/v1/messages \\`,
    `  -H "Authorization: Bearer $QUIIVI_API_KEY" \\`,
    `  -H "Content-Type: application/json" \\`,
    `  -d '{`,
    `    "to": "${to}",`,
    `    "route": "${route}",`,
    ...(senderId ? [`    "from": "${senderId}",`] : []),
    ...(imageUrl ? [`    "media_url": "${imageUrl}",`] : []),
    `    "body": "${esc(body)}"`,
    `  }'`,
  ].join("\n");
}

export function nodeSnippet(options?: SnippetOptions): string {
  const { to, body, route, senderId, imageUrl } = resolve(options);
  return [
    `import { Quiivi } from "@quiivi/node";`,
    ``,
    `const quiivi = new Quiivi(process.env.QUIIVI_API_KEY);`,
    ``,
    `const message = await quiivi.messages.send({`,
    `  to: "${to}",`,
    `  route: "${route}",`,
    ...(senderId ? [`  from: "${senderId}",`] : []),
    ...(imageUrl ? [`  mediaUrl: "${imageUrl}",`] : []),
    `  body: "${esc(body)}",`,
    `});`,
    ``,
    `// => { id: "msg_2xK9f4Qe", status: "sent" }`,
  ].join("\n");
}

export function pythonSnippet(options?: SnippetOptions): string {
  const { to, body, route, senderId, imageUrl } = resolve(options);
  return [
    `import os`,
    `from quiivi import Quiivi`,
    ``,
    `quiivi = Quiivi(api_key=os.environ["QUIIVI_API_KEY"])`,
    ``,
    `message = quiivi.messages.send(`,
    `    to="${to}",`,
    `    route="${route}",`,
    ...(senderId ? [`    from_="${senderId}",`] : []),
    ...(imageUrl ? [`    media_url="${imageUrl}",`] : []),
    `    body="${esc(body)}",`,
    `)`,
    ``,
    `print(message.id)  # msg_2xK9f4Qe`,
  ].join("\n");
}

export function phpSnippet(options?: SnippetOptions): string {
  const { to, body, route, senderId, imageUrl } = resolve(options);
  return [
    `$quiivi = new \\Quiivi\\Client(getenv("QUIIVI_API_KEY"));`,
    ``,
    `$message = $quiivi->messages->send([`,
    `    "to" => "${to}",`,
    `    "route" => "${route}",`,
    ...(senderId ? [`    "from" => "${senderId}",`] : []),
    ...(imageUrl ? [`    "media_url" => "${imageUrl}",`] : []),
    `    "body" => "${esc(body)}",`,
    `]);`,
    ``,
    `echo $message->id; // msg_2xK9f4Qe`,
  ].join("\n");
}

export function goSnippet(options?: SnippetOptions): string {
  const { to, body, route, senderId, imageUrl } = resolve(options);
  return [
    `client := quiivi.New(os.Getenv("QUIIVI_API_KEY"))`,
    ``,
    `message, err := client.Messages.Send(ctx, &quiivi.MessageParams{`,
    `    To:    "${to}",`,
    `    Route: "${route}",`,
    ...(senderId ? [`    From:  "${senderId}",`] : []),
    ...(imageUrl ? [`    MediaURL: "${imageUrl}",`] : []),
    `    Body:  "${esc(body)}",`,
    `})`,
    ``,
    `fmt.Println(message.ID) // msg_2xK9f4Qe`,
  ].join("\n");
}

export function javaSnippet(options?: SnippetOptions): string {
  const { to, body, route, senderId, imageUrl } = resolve(options);
  return [
    `Quiivi quiivi = new Quiivi(System.getenv("QUIIVI_API_KEY"));`,
    ``,
    `Message message = quiivi.messages().send(`,
    `    MessageParams.builder()`,
    `        .to("${to}")`,
    `        .route("${route}")`,
    ...(senderId ? [`        .from("${senderId}")`] : []),
    ...(imageUrl ? [`        .mediaUrl("${imageUrl}")`] : []),
    `        .body("${esc(body)}")`,
    `        .build()`,
    `);`,
    ``,
    `System.out.println(message.getId()); // msg_2xK9f4Qe`,
  ].join("\n");
}
