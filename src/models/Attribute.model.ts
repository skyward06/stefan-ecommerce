import AttributeValue from "./AttributeValue.model";

interface Attribute {
  id: string;
  name: string;
  slug: string;
  values?: AttributeValue[];
}

export default Attribute;
