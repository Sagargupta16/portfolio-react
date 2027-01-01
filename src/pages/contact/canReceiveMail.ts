const LOOKUP_TIMEOUT_MS = 3_000;
const GMAIL_DOMAINS = new Set(["gmail.com", "googlemail.com"]);
// Gmail ignores dots and everything after a plus, and its names have 6
// characters or more.
const GMAIL_MIN_NAME = 6;

const DNS_OK = 0;
const DNS_NO_SUCH_DOMAIN = 3;
const MX_RECORD = 15;
// RFC 7505: a domain that takes no mail says so with an empty mail server.
const NULL_MX = /^0\s+\.$/;

interface DnsAnswer {
   Status: number;
   Answer?: { type: number; data: string }[];
}

/** False when no mail can reach the address: its domain has no mail server, or
 *  Gmail does not allow a name that short. Only the domain leaves the browser.
 *  A lookup that fails counts as true, so a DNS problem never blocks a message. */
const canReceiveMail = async (email: string): Promise<boolean> => {
   const at = email.lastIndexOf("@");
   const domain = email.slice(at + 1).toLowerCase();
   if (GMAIL_DOMAINS.has(domain)) {
      const name = email.slice(0, at).split("+")[0]!.replaceAll(".", "");
      return name.length >= GMAIL_MIN_NAME;
   }
   try {
      const response = await fetch(
         `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
         { signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS) },
      );
      if (!response.ok) return true;
      const { Status, Answer = [] } = (await response.json()) as DnsAnswer;
      if (Status === DNS_NO_SUCH_DOMAIN) return false;
      if (Status !== DNS_OK) return true;
      return Answer.some(
         ({ type, data }) => type === MX_RECORD && !NULL_MX.test(data),
      );
   } catch {
      return true;
   }
};

export default canReceiveMail;
