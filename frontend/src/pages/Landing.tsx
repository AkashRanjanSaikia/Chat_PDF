import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Shield, Zap, MessageSquare, FileText, CheckCircle2, Github, Twitter } from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">ChatPDF</span>
          </div>
          
          <div className="hidden md:flex md:items-center md:gap-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">Sign In</Link>
            <Link to="/signup" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-0 -left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 -right-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/50 px-4 py-1.5 text-sm font-medium text-blue-700 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            <span>Powered by GPT-4o</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            Understand your PDFs <br />
            <span className="text-gradient">faster than ever</span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed">
            ChatPDF allows you to have a conversation with any document. 
            Upload your files and get instant answers, summaries, and insights using advanced AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/chat" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-lg font-bold text-white hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl">
              Start Chatting <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="#demo" className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-white border border-slate-200 px-8 py-4 text-lg font-bold text-slate-900 hover:bg-slate-50 transition-all">
              Create a Account
            </Link>
          </div>

          {/* Hero Visual Mockup */}
          <div className="relative mx-auto max-w-5xl">
            <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-2xl">
              <div className="rounded-lg border border-slate-100 bg-slate-50 overflow-hidden">
                <div className="flex h-12 items-center gap-2 border-b border-slate-100 bg-white px-4">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-slate-200"></div>
                    <div className="h-3 w-3 rounded-full bg-slate-200"></div>
                    <div className="h-3 w-3 rounded-full bg-slate-200"></div>
                  </div>
                  <div className="ml-4 h-6 w-1/3 rounded bg-slate-50"></div>
                </div>
                <div className="flex h-[400px] md:h-[600px]">
                  <div className="w-1/2 border-r border-slate-100 p-6 hidden md:block">
                    <div className="space-y-4">
                      <div className="h-4 w-full rounded bg-slate-200/50"></div>
                      <div className="h-4 w-5/6 rounded bg-slate-200/50"></div>
                      <div className="h-4 w-full rounded bg-slate-200/50"></div>
                      <div className="h-4 w-4/6 rounded bg-slate-200/50"></div>
                      <div className="mt-12 space-y-4">
                        <div className="h-4 w-full rounded bg-slate-200/50"></div>
                        <div className="h-4 w-5/6 rounded bg-slate-200/50"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 bg-white p-6">
                    <div className="flex flex-col h-full">
                      <div className="flex-1 space-y-6">
                        <div className="flex justify-end">
                          <div className="rounded-2xl bg-blue-600 px-4 py-2 text-sm text-white max-w-[80%] shadow-sm">
                            Summarize the key points of the introduction.
                          </div>
                        </div>
                        <div className="flex justify-start">
                          <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700 max-w-[80%] shadow-sm">
                            The introduction outlines three main points: 1) The growth of AI in document processing...
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 flex gap-2">
                        <div className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-400">
                          Ask a question about this document...
                        </div>
                        <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                          <ArrowRight className="h-5 w-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Supercharge your reading</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our features are designed to help you extract value from your documents in record time.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <MessageSquare className="h-6 w-6 text-blue-600" />,
                title: "Conversational AI",
                description: "Natural language interface that understands context and nuance in your documents."
              },
              {
                icon: <Zap className="h-6 w-6 text-blue-600" />,
                title: "Instant Summaries",
                description: "Get the gist of long papers, legal documents, or textbooks in seconds."
              },
              {
                icon: <Shield className="h-6 w-6 text-blue-600" />,
                title: "Private & Secure",
                description: "Your documents are encrypted and never used for training models without consent."
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">How it works</h2>
              <div className="space-y-8">
                {[
                  { step: "01", title: "Upload your PDF", description: "Simply drag and drop your document into the chat interface." },
                  { step: "02", title: "AI analyzes content", description: "Our advanced models process and index the information for instant retrieval." },
                  { step: "03", title: "Start asking questions", description: "Get answers, translations, or summaries through a simple chat." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-4xl font-black text-blue-100 leading-none">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="rounded-3xl bg-blue-600 p-8 text-white shadow-2xl relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Try it yourself</h3>
                </div>
                <p className="text-blue-50 text-lg mb-8">Experience the future of document reading. Upload your first file and start chatting today.</p>
                <button className="w-full rounded-xl bg-white py-4 text-blue-600 font-bold hover:bg-blue-50 transition-all shadow-lg">
                  Get Started for Free
                </button>
              </div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-100 rounded-full -z-0 blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-slate-800 pb-12 mb-12">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">ChatPDF</span>
            </div>
            
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>

            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="text-center text-sm">
            © {new Date().getFullYear()} ChatPDF. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;