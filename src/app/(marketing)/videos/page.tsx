import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { videos } from "@/content/resources";

export const metadata: Metadata = { title: "Video tutorials", description: "Short videos that show how to use the TechMinistry platform." };

export default function VideosPage() {
  return (
    <>
      <PageHero eyebrow="Videos" title="Learn the platform in a few minutes" lead="Short, practical walkthroughs. New videos are added as features launch." />
      <section className="section">
        <div className="container grid grid-3">
          {videos.map((v) => (
            <div key={v.slug} className="card">
              <div style={{ aspectRatio: "16 / 9", background: "var(--brand-tint)", borderRadius: 10, display: "grid", placeItems: "center", marginBottom: 14, color: "var(--brand)" }} aria-hidden="true">▶</div>
              <div className="form-note">{v.topic} · {v.length}</div>
              <h3>{v.title}</h3>
              <p className="form-note">Video coming soon.</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
