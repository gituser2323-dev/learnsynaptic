import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog-posts";
import { relatedProgramFor } from "@/lib/blog-related";

/** "Related program" call-to-action, chosen from the post's tags/category. */
export function RelatedProgramCta({ post }: { post: BlogPost }) {
  const program = relatedProgramFor(post);
  return (
    <section className="ls-section">
      <div className="ls-container">
        <div
          className="max-w-3xl rounded-2xl border p-8 md:p-10"
          style={{ borderColor: "var(--ls-border)", background: "#fff" }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--ls-blue-primary)" }}>
            Related program
          </p>
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--ls-text)" }}>
            {program.name}
          </h2>
          <p className="mb-6 leading-relaxed" style={{ color: "var(--ls-muted)" }}>
            {program.blurb}
          </p>
          <Link href={program.href} className="ls-btn-primary">
            View program <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
