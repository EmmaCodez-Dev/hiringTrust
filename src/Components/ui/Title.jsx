const Title = ({text, size = 'text-lg'}) => {
    return (<h3 className={`font-bold text-ink ${size}`}>{text}</h3>);
};

export default Title;