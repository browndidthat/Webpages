import { useState } from "react";

const data = {
  situation: {
    followers: 3500,
    activeSubs: 12,
    conversionRate: "0.34%",
    potential: "If you hit even 3% conversion = 105 paying subs",
  },
  tiers: [
    {
      name: "Admirer",
      emoji: "\u{1F440}",
      price: "$7",
      color: "#c084fc",
      tag: "Entry Hook",
      description: "Low barrier. Get followers in the door.",
      perks: [
        "Full access to solo photo & video feed",
        "Exclusive content not on free page",
        "See couples teasers & previews",
        "Occasional free PPV drops",
        "Can purchase customs at standard rate",
      ],
      strategy: "Price this to feel like a no-brainer. $7 is less than a coffee. Your goal here is volume \u2014 get as many of your 3,500 followers converting as possible. This tier alone at 100 subs = $560/mo baseline.",
    },
    {
      name: "Devoted",
      emoji: "\u{1F525}",
      price: "$18",
      color: "#f472b6",
      tag: "Core Revenue Tier",
      description: "Where most of your serious fans should land.",
      perks: [
        "Everything in Admirer",
        "Full couples content access",
        "DMs open \u2014 I actually reply \u{1F4AC}",
        "10% discount on all custom content",
        "Monthly free PPV (sent directly to you)",
        "Priority on custom request queue",
      ],
      strategy: "This is your bread-and-butter tier. The DM access + couples content combo is your main differentiator. Even 40 subs here = $720/mo. Stack this with PPV and customs and you're building real income.",
    },
    {
      name: "Obsessed",
      emoji: "\u{1F48E}",
      price: "$35",
      color: "#fb923c",
      tag: "VIP / GFE",
      description: "For your top 10\u201320 fans who want real connection.",
      perks: [
        "Everything in Devoted",
        "GFE treatment \u2014 daily good morning texts, real convos",
        "25% discount on all customs",
        "One free custom photo set per month",
        "First access to new content drops",
        "Your name in my bio for the month \u{1F5A4}",
        "Exclusive 'VIP only' posts",
      ],
      strategy: "Cap this at 15\u201320 spots to create scarcity. 15 VIPs = $525/mo just from this tier, PLUS they're your highest custom spenders. The 'name in bio' touch is low-effort but creates massive loyalty.",
    },
  ],
  customMenu: [
    {
      category: "\u{1F4F8} Photos",
      items: [
        { name: "Custom photo (1\u20133 pics)", price: "$15\u2013$25", notes: "Outfit, pose, or theme of your choice" },
        { name: "Custom photo set (8\u201312 pics)", price: "$40\u2013$65", notes: "Full themed shoot" },
        { name: "Couples custom photo set", price: "$55\u2013$80", notes: "Premium \u2014 couples content commands higher rates" },
        { name: "Rating your photo", price: "$10\u2013$15", notes: "Written response with genuine feedback" },
      ],
    },
    {
      category: "\u{1F3AC} Videos",
      items: [
        { name: "Short custom clip (1\u20132 min)", price: "$30\u2013$45", notes: "Specific request, name use, etc." },
        { name: "Custom video (3\u20135 min)", price: "$60\u2013$90", notes: "Full scene to your specs" },
        { name: "Couples custom video (3\u20135 min)", price: "$80\u2013$120", notes: "Highest value offering" },
        { name: "Dick rating video", price: "$20\u2013$35", notes: "Video response \u2014 feels more personal, higher value" },
      ],
    },
    {
      category: "\u{1F4AC} Chatting & GFE",
      items: [
        { name: "Sexting session (20 min)", price: "$20\u2013$30", notes: "Real-time chat, stay engaged" },
        { name: "Sexting session (1 hour)", price: "$60\u2013$80", notes: "Deep session package" },
        { name: "Voice message (custom)", price: "$10\u2013$20", notes: "Say their name, read a note, etc." },
        { name: "GFE add-on (monthly)", price: "$50\u2013$100", notes: "Daily texts, check-ins, emotional availability" },
      ],
    },
    {
      category: "\u{1F381} Special",
      items: [
        { name: "Birthday video shoutout", price: "$25\u2013$40", notes: "High conversion \u2014 people love these" },
        { name: "Personalized fantasy script", price: "$30\u2013$50", notes: "Written custom scenario" },
        { name: "Video call (15 min)", price: "$50\u2013$75", notes: "Offer sparingly \u2014 time valuable" },
      ],
    },
  ],
  messages: [
    {
      label: "Welcome DM (new subscriber)",
      tag: "Automation / Send immediately",
      color: "#c084fc",
      body: `Hey [name] \u{1F44B} Welcome \u2014 genuinely happy you're here.

I'm [your name], and this page is where I actually put in the work. You'll get [solo content + couples content depending on tier], and I'm not one of those creators who ghosts their inbox.

Quick note \u2014 if you ever want something specific made just for you, I do custom content and I actually enjoy making it. Just shoot me a message and we'll figure it out \u{1F525}

Glad you're here. Let me know if you have any questions.`,
    },
    {
      label: "PPV Drop Pitch (mass message)",
      tag: "Send with locked preview",
      color: "#f472b6",
      body: `I just dropped something I'm actually really proud of \u{1F525}

[Brief tease \u2014 1 sentence about what it is without giving it away]

It's locked but the preview is right there. Unlock for $[price] \u2014 this one's worth it.

Reply if you want more like this. I read everything.`,
    },
    {
      label: "Custom Content Offer (targeted DM)",
      tag: "Send to engaged followers",
      color: "#fb923c",
      body: `Hey \u2014 I noticed you've been around for a bit and wanted to reach out personally.

I'm opening up my custom request slots this week. If there's something specific you've been wanting to see \u2014 a scenario, an outfit, something with [partner name if couples] \u2014 now's a good time.

Pricing is on my menu, but shoot me a message first and we can figure out exactly what you want. No weird vibes, just good content made for you.`,
    },
    {
      label: "Follower \u2192 Subscriber Conversion",
      tag: "Post on free page / story",
      color: "#34d399",
      body: `Real talk \u2014 I've been building this page out and I finally feel like it's in a good place.

If you've been following and on the fence about subscribing, the $7 tier is genuinely a no-brainer right now. You get [X, Y, Z] and I'm actually active and responsive.

The page has been growing fast lately and I want the people who've been here a while to get in while it's still early.

Link in bio. Come find out what you've been missing \u{1F440}`,
    },
    {
      label: "Re-Engagement (lapsed or cold followers)",
      tag: "Post or story \u2014 recapture algorithm momentum",
      color: "#60a5fa",
      body: `I went quiet for a bit. Honest.

But I'm back and I'm doing this for real this time. New content dropping regularly, customs open, and I'm actually in my inbox now.

If you followed me a while back and forgot about me \u2014 this is your sign. The page is different now. Better.

Come see. \u{1F440}`,
    },
  ],
};

export default function FanslyStrategy() {
  const [tab, setTab] = useState("tiers");
  const [copiedIdx, setCopiedIdx] = useState(null);

  const copyText = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const tabs = [
    { id: "tiers", label: "Tier Setup" },
    { id: "menu", label: "Custom Menu" },
    { id: "messages", label: "Message Templates" },
    { id: "strategy", label: "Growth Strategy" },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: "#0d0d0f",
      minHeight: "100vh",
      color: "#f0eee8",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a2e 0%, #0d0d0f 60%)",
        borderBottom: "1px solid #2a2a35",
        padding: "32px 24px 0",
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#c084fc", textTransform: "uppercase", fontFamily: "monospace" }}>isthatgonnafit</span>
            <span style={{ width: 40, height: 1, background: "#c084fc", opacity: 0.4 }} />
            <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#666", textTransform: "uppercase", fontFamily: "monospace" }}>Fansly Strategy Kit</span>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: "normal", margin: "0 0 4px", lineHeight: 1.2 }}>
            Your Monetization Playbook
          </h1>
          <p style={{ fontSize: 13, color: "#888", margin: "0 0 24px", fontFamily: "monospace" }}>
            3,500 followers · 12 active subs · Conversion target: 3% = 105 subs
          </p>

          {/* Stat bar */}
          <div style={{ display: "flex", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>
            {[
              { label: "Current subs", val: "12", note: "0.34% conversion" },
              { label: "Target (3%)", val: "105", note: "$735\u2013$1,890/mo base" },
              { label: "VIP cap", val: "15\u201320", note: "Scarcity = value" },
              { label: "Platform cut", val: "20%", note: "You keep 80%" },
            ].map(s => (
              <div key={s.label} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid #2a2a35",
                borderRadius: 8,
                padding: "10px 16px",
                minWidth: 120,
              }}>
                <div style={{ fontSize: 20, fontWeight: "bold", color: "#f0eee8" }}>{s.val}</div>
                <div style={{ fontSize: 11, color: "#888", fontFamily: "monospace" }}>{s.label}</div>
                <div style={{ fontSize: 10, color: "#555", fontFamily: "monospace" }}>{s.note}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #2a2a35" }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                background: "none", border: "none",
                borderBottom: tab === t.id ? "2px solid #c084fc" : "2px solid transparent",
                color: tab === t.id ? "#c084fc" : "#666",
                padding: "10px 18px",
                fontSize: 13,
                cursor: "pointer",
                fontFamily: "monospace",
                letterSpacing: "0.05em",
                transition: "color 0.2s",
                marginBottom: -1,
              }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "28px 24px" }}>

        {/* TIERS */}
        {tab === "tiers" && (
          <div>
            <p style={{ color: "#888", fontSize: 13, fontFamily: "monospace", marginTop: 0, marginBottom: 24 }}>
              3 tiers designed to funnel your 3,500 followers into paying subs at every price comfort level.
            </p>
            {data.tiers.map((tier, i) => (
              <div key={i} style={{
                border: `1px solid ${tier.color}33`,
                borderLeft: `3px solid ${tier.color}`,
                borderRadius: 10,
                padding: "20px 22px",
                marginBottom: 18,
                background: "rgba(255,255,255,0.02)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <span style={{ fontSize: 20 }}>{tier.emoji}</span>
                    <span style={{ fontSize: 20, fontWeight: "bold", marginLeft: 8 }}>{tier.name}</span>
                    <span style={{
                      marginLeft: 10, fontSize: 10, fontFamily: "monospace",
                      background: `${tier.color}22`, color: tier.color,
                      padding: "2px 8px", borderRadius: 20, letterSpacing: "0.1em"
                    }}>{tier.tag}</span>
                  </div>
                  <div style={{ fontSize: 26, fontWeight: "bold", color: tier.color }}>{tier.price}<span style={{ fontSize: 13, color: "#666", fontWeight: "normal" }}>/mo</span></div>
                </div>
                <p style={{ fontSize: 13, color: "#aaa", margin: "8px 0 14px", fontStyle: "italic" }}>{tier.description}</p>
                <ul style={{ margin: "0 0 14px", padding: "0 0 0 18px" }}>
                  {tier.perks.map((p, j) => (
                    <li key={j} style={{ fontSize: 13, color: "#ccc", marginBottom: 5, lineHeight: 1.5 }}>{p}</li>
                  ))}
                </ul>
                <div style={{
                  background: "rgba(255,255,255,0.04)", borderRadius: 6,
                  padding: "10px 14px", fontSize: 12, color: "#aaa", fontFamily: "monospace", lineHeight: 1.6
                }}>
                  {"💡"} {tier.strategy}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CUSTOM MENU */}
        {tab === "menu" && (
          <div>
            <p style={{ color: "#888", fontSize: 13, fontFamily: "monospace", marginTop: 0, marginBottom: 24 }}>
              Pin this as a post on your Fansly. Update prices as you grow. Couples content always commands a premium.
            </p>
            {data.customMenu.map((cat, i) => (
              <div key={i} style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 15, fontWeight: "bold", marginBottom: 12, letterSpacing: "0.03em" }}>{cat.category}</div>
                <div style={{ display: "grid", gap: 8 }}>
                  {cat.items.map((item, j) => (
                    <div key={j} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      background: "rgba(255,255,255,0.03)", border: "1px solid #2a2a35",
                      borderRadius: 8, padding: "12px 16px", flexWrap: "wrap", gap: 8,
                    }}>
                      <div>
                        <div style={{ fontSize: 14, color: "#f0eee8" }}>{item.name}</div>
                        <div style={{ fontSize: 11, color: "#666", fontFamily: "monospace", marginTop: 2 }}>{item.notes}</div>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: "bold", color: "#c084fc", whiteSpace: "nowrap" }}>{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div style={{
              border: "1px solid #f472b633", borderRadius: 8, padding: "14px 18px",
              background: "rgba(244,114,182,0.05)", fontSize: 12, color: "#f472b6", fontFamily: "monospace", lineHeight: 1.7
            }}>
              {"💡"} Pro tip: Couples content should always be priced 25–40% higher than solo equivalents. It{"'"}s rarer, it feels more intimate, and your audience knows it — lean into that premium.
            </div>
          </div>
        )}

        {/* MESSAGES */}
        {tab === "messages" && (
          <div>
            <p style={{ color: "#888", fontSize: 13, fontFamily: "monospace", marginTop: 0, marginBottom: 24 }}>
              Adapt these to your voice. The brackets are fill-ins. Copy with the button and paste directly into Fansly.
            </p>
            {data.messages.map((msg, i) => (
              <div key={i} style={{
                border: `1px solid ${msg.color}33`,
                borderLeft: `3px solid ${msg.color}`,
                borderRadius: 10, padding: "18px 20px", marginBottom: 18,
                background: "rgba(255,255,255,0.02)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <span style={{ fontSize: 14, fontWeight: "bold" }}>{msg.label}</span>
                    <span style={{
                      marginLeft: 10, fontSize: 10, fontFamily: "monospace",
                      background: `${msg.color}22`, color: msg.color,
                      padding: "2px 8px", borderRadius: 20,
                    }}>{msg.tag}</span>
                  </div>
                  <button onClick={() => copyText(msg.body, i)} style={{
                    background: copiedIdx === i ? "#34d39922" : "rgba(255,255,255,0.06)",
                    border: `1px solid ${copiedIdx === i ? "#34d399" : "#444"}`,
                    color: copiedIdx === i ? "#34d399" : "#aaa",
                    borderRadius: 6, padding: "5px 14px", fontSize: 11,
                    cursor: "pointer", fontFamily: "monospace", transition: "all 0.2s",
                  }}>
                    {copiedIdx === i ? "\u2713 Copied" : "Copy"}
                  </button>
                </div>
                <pre style={{
                  background: "rgba(0,0,0,0.3)", borderRadius: 6, padding: "14px 16px",
                  fontSize: 13, color: "#d4d0c8", lineHeight: 1.7, whiteSpace: "pre-wrap",
                  fontFamily: "'Georgia', serif", margin: 0, border: "1px solid #1e1e28",
                }}>
                  {msg.body}
                </pre>
              </div>
            ))}
          </div>
        )}

        {/* STRATEGY */}
        {tab === "strategy" && (
          <div>
            <p style={{ color: "#888", fontSize: 13, fontFamily: "monospace", marginTop: 0, marginBottom: 24 }}>
              You had the algorithm fire once \u2014 here's how to recapture it and build a real conversion engine.
            </p>

            {[
              {
                title: "1. Fix the Follower \u2192 Sub Conversion Leak",
                color: "#c084fc",
                points: [
                  "3,500 followers with 12 subs means your free page isn't selling the paid one. Your bio and pinned post need to clearly show what subscribers get that followers don't.",
                  "Pin a 'What You're Missing' post with a teaser image locked behind your $7 tier. Make the preview irresistible.",
                  "Add a direct CTA in your bio: something like 'See the rest for $7 \u2192 [link]'. Make it simple and low-pressure.",
                ]
              },
              {
                title: "2. Recapture the Algorithm",
                color: "#f472b6",
                points: [
                  "Post consistently for 2\u20133 weeks even if it feels slow. The algorithm rewards activity windows, not viral spikes.",
                  "Post at least 1 free SFW or teaser piece per day on your public-facing profile \u2014 give the algorithm something to push.",
                  "Engage with your followers' comments and reactions. Activity signals matter for Fansly's 'For You' distribution.",
                  "Use the re-engagement message template on your free page \u2014 your returning followers are a warm audience ready to convert.",
                ]
              },
              {
                title: "3. Turn Your 12 Subs Into Champions",
                color: "#fb923c",
                points: [
                  "Your 12 current subs are gold. DM each of them personally. Ask what they want to see more of. Make them feel seen.",
                  "Offer them a custom at a loyalty discount \u2014 it builds attachment AND earns you money. A loyal sub tips, upgrades, and refers friends.",
                  "Consider offering your current 12 a grandfathered rate if they upgrade to Devoted \u2014 'You were here early, I want to take care of you.'",
                ]
              },
              {
                title: "4. Revenue Projection (Realistic)",
                color: "#34d399",
                points: [
                  "Month 1\u20132 goal: 30\u201350 subs across tiers. At a blended $12 avg = $360\u2013$600/mo base + PPV/customs.",
                  "Month 3\u20134 goal: 75\u2013100 subs. At $12 avg = $900\u2013$1,200/mo base. Customs and PPV pushing this toward $1,500\u2013$2,000+.",
                  "The turning point is usually around 50 active subs \u2014 that's where PPV drops and mass messages start generating consistent side income.",
                  "One PPV mass message to 100 subs at $10, even at 20% open rate, is $200 in a single send. That scales fast.",
                ]
              },
            ].map((section, i) => (
              <div key={i} style={{
                padding: "16px 18px", marginBottom: 18,
                background: "rgba(255,255,255,0.02)",
                borderRadius: "0 8px 8px 0",
                border: `1px solid ${section.color}22`,
                borderLeft: `3px solid ${section.color}`,
              }}>
                <div style={{ fontSize: 14, fontWeight: "bold", color: section.color, marginBottom: 12 }}>{section.title}</div>
                <ul style={{ margin: 0, padding: "0 0 0 18px" }}>
                  {section.points.map((p, j) => (
                    <li key={j} style={{ fontSize: 13, color: "#ccc", marginBottom: 8, lineHeight: 1.65 }}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
