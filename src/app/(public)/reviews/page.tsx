import { Star } from "lucide-react"

export default function ReviewsPage() {
    return (
        <div className="bg-background min-h-screen py-20">
            <div className="container max-w-5xl space-y-12">
                <div className="text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-black text-foreground">Loved by 100,000+ Remote Workers</h1>
                    <p className="text-xl text-muted-foreground">Don't just take our word for it. Here's what our community has to say.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        {
                            name: "Sarah Jenkins",
                            role: "Product Designer @ Spotify",
                            text: "I was skeptical at first, but GetRemote actually delivers. The 'Direct Access' feature helped me bypass the recruiter screen and talk straight to the hiring manager.",
                            img: "https://i.pravatar.cc/150?img=1"
                        },
                        {
                            name: "David Kim",
                            role: "Senior Dev @ Shopify",
                            text: "The quality of listings is unmatched. No scams, no 'commission-only' nonsense. Just real jobs paying real salaries.",
                            img: "https://i.pravatar.cc/150?img=11"
                        },
                        {
                            name: "Elena Rodriguez",
                            role: "Marketing Lead @ Notion",
                            text: "The resume guide resource was a game changer. I tweaked my CV based on their advice and got 3 callbacks in a week.",
                            img: "https://i.pravatar.cc/150?img=5"
                        },
                        {
                            name: "James Smith",
                            role: "Customer Success @ Canva",
                            text: "Worth every penny for the premium plan. The early alerts gave me a huge head start on applications.",
                            img: "https://i.pravatar.cc/150?img=3"
                        }
                    ].map((review, i) => (
                        <div key={i} className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                            <div className="flex gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                            </div>
                            <p className="text-lg text-foreground mb-6 leading-relaxed">"{review.text}"</p>
                            <div className="flex items-center gap-4">
                                <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full" />
                                <div>
                                    <h4 className="font-bold text-foreground">{review.name}</h4>
                                    <p className="text-sm text-muted-foreground">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
