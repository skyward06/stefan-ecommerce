import Attribute from "./Attribute.model";

interface AttributeValue {
  id: string;
  value: string;
  attributeId: string;
  attribute?: Attribute;
}

export default AttributeValue;
