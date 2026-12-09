interface CardProps{
    title: string;
    children: React.ReactNode;
    description?: string;
}

const Card = ({title, children, description}: CardProps)=>{
    return (
      <>
        <div className="mx-auto mt-12 max-w-md rounded-lg border border-black bg-white p-6">
          <h2 className="mb-2 text-lg font-bold text-black">{title}</h2>
          <p>{description}</p>
          <div className="text-red">{children}</div>
        </div>
      </>
    );
}
export default Card