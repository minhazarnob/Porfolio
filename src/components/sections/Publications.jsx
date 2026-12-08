
import researchImg from '../../assets/images/Research-Product.png';
import { BookOpen, ExternalLink } from 'lucide-react';
import FadeIn from '../animations/FadeIn';

const Publications = () => {
    const title = "Hyperspectral Imaging and Explainable Machine Learning for Broccoli Quality Assessment";

    return (
        <section id="publications" className="relative py-20 bg-black overflow-hidden">

            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"/>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"/>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn delay={0}>
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
                            <BookOpen className="w-4 h-4 text-primary"/>
                            <span className="text-sm text-primary font-medium tracking-wider uppercase">Publications</span>
                        </div>
                        <h2 className="text-2xl lg:text-3xl font-normal text-white mb-4 max-w-2xl mx-auto">
                            Research & Publications
                        </h2>
                        <p className="text-lg text-white/60 max-w-xl mx-auto">
                            Peer-reviewed research contributing to food quality assessment
                        </p>
                    </div>
                </FadeIn>

                <div className="max-w-2xl mx-auto">
                    <FadeIn delay={100}>
                        <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300">
                                <div className="flex items-center justify-between gap-4 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
                                            <BookOpen className="w-6 h-6 text-primary"/>
                                        </div>
                                        <h3 className="text-xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
                                            {title}
                                        </h3>
                                    </div>
                                    <a
                                        href="https://doi.org/10.1007/s12161-026-03340-0"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-primary hover:text-white transition-colors duration-300 shrink-0"
                                        aria-label="DOI link"
                                    >
                                        <ExternalLink className="w-8 h-8"/>
                                    </a>
                                </div>

                            <div className="rounded-2xl overflow-hidden mb-6 bg-white/5">
                                <img src={researchImg} alt={title} className="w-full h-auto object-contain"/>
                            </div>

                            <p className="text-white/60 leading-relaxed">
                                S. M. H. S. Iqbal, M. A. Shikder, M. Z. Islam, M. A. Johab, M. M. Khatun, M. N. Imtiaz, M. S. 
                                Azam, M. A. Rahim, M. W. Ahmed, and M. T. Ahmed, “Hyperspectral imaging and explainable machine 
                                learning for broccoli quality assessment,” Food Anal. Methods, vol. 19, Art. no. 423, 2026.
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default Publications;