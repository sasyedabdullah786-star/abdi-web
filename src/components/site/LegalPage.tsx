import { Link } from "@tanstack/react-router";

export function LegalPage({ title, sections }: { title: string; sections: [string, string[]][] }) {
  return (
    <div className="container-luxe py-16">
      <div style={{ maxWidth: "42rem" }}>
        <h1 className="text-4xl font-semibold">{title}</h1>
        <p className="mt-2 text-muted-foreground">Last updated: 27 December 2026</p>
        {sections.map(([heading, paragraphs]) => (
          <section key={heading} style={{ marginTop: "2rem" }}>
            <h2 className="text-xl font-semibold">{heading}</h2>
            {paragraphs.map((p) => (
              <p key={p} style={{ marginTop: "0.75rem", lineHeight: 1.6 }}>{p}</p>
            ))}
          </section>
        ))}
        <p style={{ marginTop: "2rem" }}>
          Questions? <a className="underline break-all" href="mailto:abdixcode.abdi@gmail.com">abdixcode.abdi@gmail.com</a> or{" "}
          <Link className="underline" to="/contact">contact us</Link>.
        </p>
      </div>
    </div>
  );
}
