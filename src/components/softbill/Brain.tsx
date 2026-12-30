import { Reveal } from "@/components/ui/Reveal";

export function Brain() {
  return (
    <section className="brain dark" aria-labelledby="brainTitle">
      <div className="wrap brain__in">
        <Reveal as="h2" id="brainTitle">It understands how a shop talks</Reveal>
        <Reveal as="ol" className="reads" delay={1}>
          <li><span lang="bn">দশ, ek dojon, 5 hajar</span><p>Bangla digits and number words become quantities and prices</p></li>
          <li><span lang="bn">rahim · rohim · রহিম</span><p>Customers are searched by sound and spelling. If it is only close, it asks “Did you mean?”</p></li>
          <li><span lang="bn">kolom → pen</span><p>Everyday product words match your catalog, and a pen is never a pencil</p></li>
          <li><span>Offline first</span><p>The built-in reader needs no internet. You can add your own AI keys, or run a model on your own PC</p></li>
        </Reveal>
      </div>
    </section>
  );
}
