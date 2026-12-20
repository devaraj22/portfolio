import { Github, Linkedin, Mail, Phone } from "lucide-react";
export function SocialIcon({ type }: { type: string }) {
  const c = "h-5 w-5"; return type === "github" ? <Github className={c} /> : type === "linkedin" ? <Linkedin className={c} /> : type === "phone" ? <Phone className={c} /> : <Mail className={c} />;
}
