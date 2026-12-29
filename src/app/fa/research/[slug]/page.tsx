import { notFound } from "next/navigation";
import Image from "next/image";
import { studies, dates, github, works } from "../../catalog";
import { profile } from "../../content";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return studies.map((p) => ({ slug: p.path.split("/").pop()! }));
}
async function study({ params }: Props) {
  const { slug } = await params;
  return studies.find((p) => p.path === "/fa/research/" + slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await study(props),
    title = p.title + " | احمد دهقان",
    url = profile.site + p.path,
    images = ["/research-" + p.id + ".webp"];
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { title, url, description: p.summary, images, locale: "fa_IR" },
    twitter: {
      title,
      description: p.summary,
      images,
      card: "summary_large_image",
    },
  };
}
export default async function Page(props: Props) {
  const p = await study(props),
    i = studies.indexOf(p);
  return (
    <main className="wrap sub">
      <a href="/fa#research">→ همهٔ پروژه‌ها</a>
      <section className="duo">
        <article>
          <small>
            {p.category} · {dates(p.period)} · {p.status}
          </small>
          <h1>{p.title}</h1>
          <p>{p.question}</p>
          <h2>نقش من و روش کار</h2>
          {p.points.slice(0, 2).map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p dir="ltr" className="tools">
            {p.tools.join(" · ")}
          </p>
          <h2>نتیجه و محدودیت‌ها</h2>
          <p>{p.result}</p>
          {i === 1 && (
            <figure>
              <figcaption>
                نسبت تقریب بیشینه‌برش در شبیه‌سازی · گزارش شخصی، بدون ارزیابی
                مستقل
              </figcaption>
              {[70, 90].map((v, j) => (
                <div className="row" key={v}>
                  عمق {j ? "۲" : "۱"}{" "}
                  <meter
                    min={0}
                    max={100}
                    value={v}
                    aria-label={"عمق " + (j + 1)}
                  />
                  {j ? "۰٫۹" : "۰٫۷"}
                </div>
              ))}
            </figure>
          )}
          <p>{p.limit}</p>
        </article>
        <aside>
          <Image
            src={"/research-" + p.id + ".webp"}
            width={600}
            height={400}
            sizes="430px"
            alt=""
          />
          <h2>منابع مرتبط</h2>
          {i === 0 && (
            <a href={github + "Gastric_Cancer"}>
              کد تحلیل داده‌ها در GitHub ↗
            </a>
          )}
          {i === 2 && (
            <a href={github + "MasterthesisPDF"}>پروندهٔ پایان‌نامه ↗</a>
          )}
          {i === 1 && (
            <p>
              کد و گزارش مستقل این شبیه‌سازی در دسترس نیست. پیش‌چاپ‌های زیر
              کاربردهای دیگری از همین روش کدگذاری را بررسی می‌کنند.
            </p>
          )}
          {works
            .filter((w) => w.project === i)
            .map((w) => (
              <p key={w.id} dir="ltr" lang="en">
                <a href={"/fa/publications#paper-" + w.id}>{w.title} ↗</a>
              </p>
            ))}
          <a className="btn" href="/fa#contact">
            گفت‌وگو دربارهٔ پروژه
          </a>
        </aside>
      </section>
    </main>
  );
}
