import { handler } from "../netlify/functions/submit-scholarship.mjs";
import { invokeNetlifyHandler } from "../vercel/netlify-adapter.mjs";

export default (request) => invokeNetlifyHandler(request, handler);
