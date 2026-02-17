import React from 'react';
import { Layout } from '@/components/layout/Layout';
import { HeroSlider } from '@/components/home/HeroSlider';
import { Features } from '@/components/home/Features';
import { CategoriesGrid } from '@/components/home/CategoriesGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { Newsletter } from '@/components/home/Newsletter';

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroSlider />
      <Features />
      <CategoriesGrid />
      <FeaturedProducts />
      <Newsletter />
    </Layout>
  );
};

export default Index;
