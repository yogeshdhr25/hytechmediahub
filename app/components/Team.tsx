export default function Team() {
  const team = [
    { name: 'Yogiraj Davane', role: 'Founder & Director' },
    { name: 'Harshada Jondhale', role: 'Creative Director' },
    { name: 'Shubhangi Karale', role: 'Team Lead' },
    { name: 'Abhishek Khillare', role: 'Senior Designer' },
    { name: 'Aniket Koli', role: 'Developer' },
    { name: 'Akash Kamble', role: 'Marketing Manager' },
  ]

  return (
    <section id="team" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12 text-gradient">Our Team</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {team.map((member, i) => (
          <div key={i} className="text-center p-6 glass-morphism rounded-lg">
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-cyan">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
