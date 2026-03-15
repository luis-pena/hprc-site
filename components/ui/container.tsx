type ContainerProps = {
  children: React.ReactNode;
};

const Container: React.FC<ContainerProps> = ({ children }) => {
  return <div className="container 2xl mx-auto w-3/4">{children}</div>;
};

export default Container;
