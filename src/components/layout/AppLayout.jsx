import { Layout } from 'antd'
import { AppHeader } from './AppHeader';
import { AppContent } from './AppContent';
import { AppFooter } from './AppFooter';

export const AppLayout = () => {
 
    return (
        <Layout >
            <AppHeader />
            <Layout>
                <AppContent />
            </Layout>
            {/* <AppFooter /> */}
        </Layout>
    )
}