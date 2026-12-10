import { handler } from "../netlify/functions/submit-lead.mjs";
import { invokeNetlifyHandler } from "../vercel/netlify-adapter.mjs";

export default (request) => invokeNetlifyHandler(request, handler);
