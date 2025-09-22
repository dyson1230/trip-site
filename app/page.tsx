"use client";
import { useEffect } from "react";

export default function Page() {
  // —— Data ——
  const airbnbs = [
    {
      title: "Airbnb 选项 A",
      url: "https://www.airbnb.com.au/rooms/1231509265240339680",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=60",
      alt: "海边别墅风格",
    },
    {
      title: "Airbnb 选项 B",
      url: "https://www.airbnb.com.au/rooms/50092071",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=60",
      alt: "海边别墅风格",
    },
    {
      title: "Airbnb 选项 C",
      url: "https://www.airbnb.com.au/rooms/1172936870558634727",
      img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=60",
      alt: "海边别墅风格",
    },
  ];

  const days = [
    {
      date: "2025-09-29 (周一)",
      titleZh:
        "悉尼 →(2小时) Goulburn 午饭 Trappers Bakery →(30分钟) Taralga 农场 →(30分钟) Goulburn 大绵羊 →(2小时) Jervis Bay 住宿",
      titleEn:
        "Sydney →(2h) lunch at Trappers Bakery in Goulburn →(30m) Taralga Wildlife Park/Farm →(30m) Big Merino in Goulburn →(2h) stay overnight in Jervis Bay",
    },
    {
      date: "2025-09-30 (周二)",
      titleZh: "Jervis Bay 精华 → 海豚/鲸鱼 → 白沙滩 → 灯塔 → 蓝眼泪 → 观星",
      titleEn:
        "Jervis Bay highlights → dolphin/whale cruise → Hyams Beach → lighthouse ruins → ‘blue tears’ → stargazing",
    },
    {
      date: "2025-10-01 (周三)",
      titleZh: "Bendalong 魔鬼鱼 → 海边崖洞 → 返悉尼",
      titleEn: "Bendalong rays → sea cave → return to Sydney",
    },
  ];

  const restaurantImage =
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=60";

  const restaurants = [
    {
      name: "Crookhaven Rokk Oysters / Jim Wild's Oysters",
      note: "生蚝 | 距 Huskisson 约 30 分钟车程",
      map: "https://www.google.com/maps/search/?api=1&query=Jim+Wild%27s+Oysters+Greenwell+Point",
      img: restaurantImage,
    },
    {
      name: "Pasta Buoy",
      note: "手工意面 网红餐厅",
      map: "https://www.google.com/maps/search/?api=1&query=Pasta+Buoy+Huskisson",
      link: "https://www.pastabuoy.com/",
      img: restaurantImage,
    },
    {
      name: "World Famous Fish N Chips",
      note: "炸鱼薯条",
      map: "https://www.google.com/maps/search/?api=1&query=World+Famous+Fish+%27n%27+Chips+Huskisson",
      img: restaurantImage,
    },
    {
      name: "5 Little Pigs",
      note: "早餐 咖啡",
      map: "https://www.google.com/maps/search/?api=1&query=5+Little+Pigs+Huskisson",
      link: "https://5littlepigs.com.au/",
      img: restaurantImage,
    },
    {
      name: "Huskisson Stonegrill 自烤牛排",
      note: "自烤牛排",
      link: "https://www.stonegrill.net.au/",
      map: "https://www.google.com/maps/search/?api=1&query=Huskisson+Stonegrill",
      img: restaurantImage,
    },
    {
      name: "La Vespa Italian Restaurant",
      note: "意大利菜",
      map: "https://www.google.com/maps/search/?api=1&query=La+Vespa+Huskisson",
      link: "https://www.lavespaitalianrestaurant.com/",
      img: restaurantImage,
    },
  ];

  const totalPerPerson = 144.1 + 54.84 + 85 + 20 + 210;

  // —— UI ——
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1511149670938-3e45c414cb2e?auto=format&fit=crop&w=1600&q=60"
            alt="Jervis Bay"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow-sm">
            悉尼 → Taralga → Jervis Bay 3天2晚
          </h1>
          <p className="mt-2 text-lg md:text-xl">
            Sydney → Taralga → Jervis Bay · 3 Days 2 Nights
          </p>
          <p className="mt-3 text-sm md:text-base opacity-80">
            出行日期 / Dates: 2025-09-29 → 2025-10-01 · 人数示例：6 人
          </p>
        </div>
      </header>

      {/* Cost */}
      <section className="mx-auto max-w-6xl px-6 py-10" id="costs">
        <h2 className="text-2xl font-bold">费用概览 · Cost Overview</h2>
        <div className="mt-4 grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="p-5 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">租车 / Car Rental</h3>
            <p className="mt-1 text-sm opacity-80">Kia Carnival A$288.2/天 × 3天</p>
            <p className="mt-2 text-2xl font-extrabold">A$864.6</p>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">观海豚 / Dolphin Cruise</h3>
            <p className="mt-1 text-sm opacity-80">每人 / per person</p>
            <p className="mt-2 text-2xl font-extrabold">A$54.84</p>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">观星 / Stargazing</h3>
            <p className="mt-1 text-sm opacity-80">每人 / per person</p>
            <p className="mt-2 text-2xl font-extrabold">A$85</p>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">Taralga 农场 / Farm Entry</h3>
            <p className="mt-1 text-sm opacity-80">每人 / per person</p>
            <p className="mt-2 text-2xl font-extrabold">A$20</p>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow">
            <h3 className="font-semibold">住宿 / Accommodation</h3>
            <p className="mt-1 text-sm opacity-80">3天2晚 · 每人约 / per person approx.</p>
            <p className="mt-2 text-2xl font-extrabold">A$210</p>
          </div>
          <div className="p-5 bg-white rounded-2xl shadow col-span-full">
            <h3 className="font-semibold">人均总费用 / Total Per Person (6人)</h3>
            <p className="mt-1 text-sm opacity-80">包含租车、住宿、门票等 / includes car, stays, tickets</p>
            <p className="mt-2 text-2xl font-extrabold">A${totalPerPerson.toFixed(2)}</p>
          </div>
        </div>
      </section>

      {/* Stays */}
      <section className="mx-auto max-w-6xl px-6 py-10" id="stay">
        <h2 className="text-2xl font-bold">可选住宿 · Stay Options (Airbnb)</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-6">
          {airbnbs.map((a, i) => (
            <a
              key={i}
              href={a.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl overflow-hidden bg-white shadow hover:shadow-lg"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={a.img}
                  alt={a.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-sm opacity-80">点击查看房源 / View listing</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Itinerary */}
      <section className="mx-auto max-w-6xl px-6 py-10" id="itinerary">
        <h2 className="text-2xl font-bold">行程安排 · Itinerary</h2>
        <div className="mt-6 space-y-8">
          {days.map((d, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow overflow-hidden">
              <div className="p-5 border-b">
                <div className="text-sm opacity-70">{d.date}</div>
                <h3 className="mt-1 text-lg md:text-xl font-semibold">{d.titleZh}</h3>
                <p className="text-sm opacity-80">{d.titleEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Food */}
      <section className="mx-auto max-w-6xl px-6 py-10" id="food">
        <h2 className="text-2xl font-bold">餐厅推荐 · Where to Eat (Huskisson)</h2>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          {restaurants.map((r, i) => {
            const cardHref = r.link || r.map;
            const open = () => {
              if (!cardHref) return;
              if (typeof window !== "undefined") {
                window.open(cardHref, "_blank", "noopener,noreferrer");
              }
            };
            return (
              <div
                key={i}
                role="link"
                aria-label={`打开 ${r.name} 的网站`}
                onClick={open}
                className="p-4 bg-white rounded-2xl shadow flex items-start gap-3 cursor-pointer hover:shadow-lg transition"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={r.img} alt={r.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-sm opacity-80">{r.note}</div>
                  <div className="mt-2 flex gap-2">
                    {r.map && (
                      <a
                        className="px-3 py-1 rounded-xl border hover:bg-neutral-50 text-sm"
                        href={r.map}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        地图 / Map
                      </a>
                    )}
                    {r.link && (
                      <a
                        className="px-3 py-1 rounded-xl border hover:bg-neutral-50 text-sm"
                        href={r.link}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        官网 / Site
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
