import { useSearchPlaces } from "@/services/emailScrapper/use-emailScrapper";
import usePageMetadata from "@/components/UsePageMetadata";
import ButtonSpinner from "@/components/ButtonSpiner";
import InputField from "@/components/InputField";
import PageHeader from "@/components/PageHeader";
import { ChangeEvent, useState } from "react";
import Button from "@/components/Button";
import DataList from "./DataList";
import Filters from "./Filters";
import { toast } from "sonner";

const EmailScrapper = () => {
  usePageMetadata({
    title: "Email scraping with location search",
    description: "Try out our powerful email scraping tool",
  });

  const [inputs, setInputs] = useState<{
    location: string;
    state: string;
    city: string;
  }>({
    location: "",
    state: "",
    city: "",
  });

  const [data, setData] = useState<any[]>([]);
  const { mutateAsync, isPending: isLoading } = useSearchPlaces();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setData([]);

    if (!inputs.location || !inputs.state || !inputs.city) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await mutateAsync(inputs);
      setData(res.message);
      setInputs({ location: "", state: "", city: "" });
      toast.success("Search completed!");
    } catch (error) {
      toast.error("Failed to fetch results");
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <PageHeader
        title="Email scraping with location search"
        backLink={-1}
        useBackArrow
      />

      {/* Search Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8"
      >
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-primary">
            Search for business leads and places on the go...
          </h3>
          <p className="text-sm text-primary/80">
            Find business leads from different platforms. You can enter any
            location or place to search (e.g., restaurants, hotels, schools,
            etc.). State and city are required for accurate results.
          </p>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <InputField
            placeholder="e.g: Restaurant, Hotels, etc"
            label="Location"
            type="text"
            name="location"
            value={inputs.location}
            handleChange={handleChange}
            required
          />
          <InputField
            placeholder="e.g: Rivers"
            label="State"
            type="text"
            name="state"
            value={inputs.state}
            handleChange={handleChange}
            required
          />
          <InputField
            placeholder="e.g: Portharcourt"
            label="City"
            type="text"
            name="city"
            value={inputs.city}
            handleChange={handleChange}
            required
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-center sm:justify-start">
          {isLoading ? (
            <div className="flex items-center gap-2 px-6 py-2">
              <ButtonSpinner />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Searching...
              </span>
            </div>
          ) : (
            <Button text="Search lead" type="submit" />
          )}
        </div>
      </form>

      {/* Results Section */}
      {data.length > 0 && (
        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Filters Sidebar */}
            <div className="lg:w-72">
              <Filters />
            </div>

            {/* Data List */}
            <div className="flex-1">
              <DataList data={data} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailScrapper;