declare module 'react-confetti' {
    import React from 'react';

    interface ConfettiProps {
        width: number;
        height: number;
        numberOfPieces?: number;
        recycle?: boolean;
        main?: boolean;
    }

    export default class Confetti extends React.Component<ConfettiProps> { }
}
