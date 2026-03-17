import { Layout } from 'antd'

export const AppFooter = () => {
    const footerStyle = {
        textAlign: 'center',
        color: '#fff',
        height: '100%',
        backgroundColor: '#4096ff',
    };
    return (
        <Layout.Footer style={footerStyle}>Footer</Layout.Footer>
    )
}