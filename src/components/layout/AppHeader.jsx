import { Layout } from 'antd'
export const AppHeader = () => {
    const headerStyle = {
        textAlign: 'center',
        backgroundColor: '#ff4040',
        padding: '30px 0 30px 0',
      height: 120,
      innerHeight: 1,
    };

    const  sizeStyle = {
        fontSize: 30,
        color: '#fff',
    }
    return (
        <Layout.Header style={headerStyle}>
            <h1 style={sizeStyle}>Pomodoro</h1>
        </Layout.Header>
    )
}