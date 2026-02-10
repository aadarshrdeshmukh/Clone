import Header from '../../components/Header/Header';
import HeroSection from '../../components/HeroSection/HeroSection';
import PromoSection from '../../components/PromoSection/PromoSection';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import SecuritySection from '../../components/SecuritySection/SecuritySection';
import CryptoSupportSection from '../../components/CryptoSupportSection/CryptoSupportSection';
import LedgerLiveSection from '../../components/LedgerLiveSection/LedgerLiveSection';
import SecurityBanner from '../../components/SecurityBanner/SecurityBanner';
import LedgerRecoverSection from '../../components/LedgerRecoverSection/LedgerRecoverSection';
import TestimonialsSection from '../../components/TestimonialsSection/TestimonialsSection';
import FAQSection from '../../components/FAQSection/FAQSection';
import DiscoverSection from '../../components/DiscoverSection/DiscoverSection';
import FooterSection from '../../components/FooterSection/FooterSection';
import MainFooter from '../../components/MainFooter/MainFooter';

const Home = () => {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <PromoSection />
                <ProductGrid />
                <SecuritySection />
                <CryptoSupportSection />
                <LedgerLiveSection />
                <SecurityBanner />
                <LedgerRecoverSection />
                <TestimonialsSection />
                <FAQSection />
                <DiscoverSection />
                <FooterSection />
                <MainFooter />
            </main>
        </>
    );
};

export default Home;
