import { Button, Flex } from 'antd';
import { useState, useEffect } from 'react';
export const CountDown = () => {
    const [activeModes, setActiveModes] = useState('pomodoro');
    const [duration, setDuration] = useState(25 * 60 * 1000)
    const [buttonStart, setButtonStart] = useState(false)

    const modes = [
        { key: 'pomodoro', label: 'Pomodoro', duration: 25 * 60 * 1000 },
        { key: 'short break', label: 'Short Break', duration: 10 * 60 * 1000 },
        { key: 'long break', label: 'Long Break', duration: 20 * 60 * 1000 }
    ];


    function activeTime() {
        setButtonStart(!buttonStart)
    }


    useEffect(() => {
        let interval = null;
        if (buttonStart && duration > 0) {
            interval = setInterval(() => {
                setDuration(prev => prev - 1000)
            }, 1000)
        }
        return () => clearInterval(interval);
    }, [buttonStart, duration])

    function handleModeClick(key) {
        setActiveModes(key)
        const selectActiveTime = modes.find(mode => mode.key === key)
        setDuration(selectActiveTime.duration)
    }

    const backgroundContainer = {
        background: '#ffffff23',
        width: 800,
        height: 500,
        textAlign: 'center',
        borderRadius: 30,
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
    }

    const styleModes = {
        display: 'flex',
        justifyContent: 'center',
    }

    const styleTime = {
        fontSize: 'calc(2rem + 4vw)',
        color: '#ffff',
        fontWeight: 700,

    }

    const styleButton = {
        padding: 30,
        fontSize: '2rem',
        fontWeight: 700,
        background: '#ffff',
        color: '#ff000097',
        boxShadow: '#ffffff94 0px 15px 0px 0px',
    }

    const styleButtonModes = {
        background: '#75060693',
        fontWeight: 700,
    }

    const styleButtonActive = {
        background: '#ff0000',
        fontWeight: 700,
        boxShadow: '#0000007f 0 10px 5px 1px'
    }

    const formatTime = (milliseconds) => {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <div style={backgroundContainer}>
            <div style={styleModes}>
                <Flex wrap gap="small">
                    {modes.map(({ key, label }) => (
                        <Button key={key} type='primary' style={activeModes === key ? styleButtonActive : styleButtonModes} onClick={() => handleModeClick(key)}>
                            {label}
                        </Button>
                    ))}
                </Flex>
            </div>
            <div>
                <p style={styleTime}>{formatTime(duration)}</p>
            </div>
            <Button type="primary"  onClick={activeTime} style={styleButton} danger>
                {buttonStart ? 'pause' : 'start'}
            </Button>
        </div>
    );
}