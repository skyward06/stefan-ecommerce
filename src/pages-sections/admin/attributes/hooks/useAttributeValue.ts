import { useRouter } from "next/navigation";
import useToast from "hooks/useToast";
import { deleteAttributeValue, updateAttributeValue } from "services/attributes";

export default function useAttributeValue() {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteAttrValue = (id: string) => async () => {
    if (window.confirm("Are you want to delete this attribute value?")) {
      try {
        await deleteAttributeValue(id);
        successToast("Attribute Value deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  };

  const handleUpdateAttrValue = async (id: string, data: { name: string }) => {
    try {
      await updateAttributeValue(id, data);
      successToast("Attribute Value updated successfully!");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  };

  return { handleDeleteAttrValue, handleUpdateAttrValue };
}
