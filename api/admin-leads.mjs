import { handler } from "../netlify/functions/admin-leads.mjs";
import { invokeNetlifyHandler } from "../vercel/netlify-adapter.mjs";

export default (request) => invokeNetlifyHandler(request, handler);
