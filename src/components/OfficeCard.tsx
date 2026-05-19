import type { Office } from "../types/office";

type Props = {
  office: Office;
}

const OfficeCard = ({ office }: Props) => {
  return (
    <div className="office-card">
        <h2 className="office-card__name">{office.name}</h2>
        <address className="office-card__address">
          {office.addressLine1},<br />
          {office.addressLine2},<br />
          {office.city},<br /> 
          {office.postcode}
        </address>
      </div>
  );
};

export default OfficeCard;