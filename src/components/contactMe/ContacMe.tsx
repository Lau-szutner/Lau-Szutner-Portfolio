import FormPanel from './FormPanel';
import InfoPanel from './InfoPanel';

const ContacMe = () => {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 md:px-8 w-full flex flex-col items-center" id="Contact">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <FormPanel />
        <InfoPanel />
      </div>
    </section>
  );
};

export default ContacMe;
