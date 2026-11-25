const rows = [
  { name: "TCP", emoji: "📞", analogy: "A phone call. Say hello, wait for 'hello' back, then talk.", fact: "Has a handshake. Reliable.", uses: "HTTP, FTP, Telnet", color: "bg-kelp/15 border-kelp" },
  { name: "UDP", emoji: "📮", analogy: "Mailing postcards. Drop it and go. No 'did you get it?'", fact: "No handshake. Fast.", uses: "DNS, DHCP, SNMP", color: "bg-coral/15 border-coral" },
];
export default function TcpUdp() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {rows.map((r) => (
        <div key={r.name} className={`rounded-3xl border-4 p-5 ${r.color}`}>
          <div className="flex items-center gap-3"><span className="text-5xl">{r.emoji}</span><h3 className="font-head text-3xl">{r.name}</h3></div>
          <p className="mt-3 text-lg">{r.analogy}</p>
          <p className="mt-2 font-bold">{r.fact}</p>
          <p className="text-sm">Used by: {r.uses}</p>
        </div>
      ))}
    </div>
  );
}
