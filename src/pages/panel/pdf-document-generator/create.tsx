import { PageTitle } from "@/components/PageTittle";
import type { PdfGenerateReq } from "@/interfaces/request/document-pdf.req";
import { useGenerateDocumentPdf } from "@/services/pdf-generation";
import { addToast, Button, Card, CardBody, CardHeader, Input, Textarea } from "@heroui/react";
import { FileText, Gem, Languages, Workflow } from "lucide-react";
import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { useNavigate } from "react-router";

const initialData = {
    topic: "",
    document_type: "",
    target_audience: "",
    language: "",
    additional_instruction: "",
}

type FormFieldErrors = Partial<Record<keyof PdfGenerateReq, string>>;
type TouchedFields = Partial<Record<keyof PdfGenerateReq, boolean>>;

export default function CreateDocument () {
    const navigate = useNavigate()
    const [ isSubmitting, setIsSubmitting ] = useState<boolean>(false)
    const [ form, setForm ] = useState<PdfGenerateReq>(initialData)
    const [ touched, setTouched ] = useState<TouchedFields>({});
    const [ formError, setFormError ] = useState<FormFieldErrors>()

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const fieldName = name as keyof PdfGenerateReq;
        setForm((prev) => {
            const nextForm = {
                ...prev,
                [fieldName]: value
            }

            if (touched[fieldName]) {
                const nextErrors = validate(nextForm);
                setFormError((prevErr) => ({
                    ...prevErr,
                    [fieldName]: nextErrors[fieldName],
                }));
            }
            return nextForm
        })
    }

    const validate = (values: PdfGenerateReq): FormFieldErrors => {
        const errors: FormFieldErrors = {}
        const topic = values.topic.trim();
        if (!topic) {
            errors.topic = "Topic is required";
        } else if (topic.length < 3) {
            errors.topic = "Topic must be at least 3 characters";
        }
        const document_type = values.document_type.trim();
        if (!document_type) {
            errors.document_type = "Document type is required";
        } else if (document_type.length < 3) {
            errors.document_type = "Document type must be at least 3 characters";
        }

        const language = values.language.trim();
        if (!language) {
            errors.language = "Language is required";
        } else if (language.length < 3) {
            errors.language = "Language must be at least 3 characters";
        }

        return errors;
    }

    const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
        const fieldName = e.target.name as keyof PdfGenerateReq;

        setTouched((prev) => ({
            ...prev,
            [fieldName]: true,
        }));

        const fieldErrors = validate(form);
        setFormError((prev) => ({
            ...prev,
            [fieldName]: fieldErrors[fieldName],
        }));
    };

    const { mutateAsync } = useGenerateDocumentPdf()

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setTouched({
            topic: true,
            document_type: true,
            target_audience: true,
            language: true,
            additional_instruction: true,
        });

        const errors = validate(form);
        setFormError(errors);

        if (Object.keys(errors).length > 0) {
            addToast({
                title: "Please check your input",
                description: "Some fields contain invalid or incomplete information. Please review them and try again.",
                color: "warning",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            await mutateAsync(form);

            addToast({
                title: "PDF document generated successfully!",
                description: "Your document has been created successfully. You can now view and manage your generated PDF.",
                color: "success",
            });

            navigate("/pdf-document-generator");

        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "An unexpected error occurred while generating your PDF document.";

            addToast({
                title: "Failed to generate PDF document",
                description: message,
                color: "danger",
            });

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <PageTitle
                title={"Create New PDF Document"}
                subTitle="Create a new PDF document by generating content, customizing its structure, and reviewing the final result before exporting."
                breadcrumbs={[
                    {
                        key: "pdf-document-generator",
                        title: "PDF Document Generator",
                        href: "/pdf-document-generator",
                    },
                    {
                        key: "create",
                        title: "New Data",
                        href: `/pdf-document-generator/create`,
                    },
                ]}
                backUrl="/pdf-document-generator"
            />
            <Card>
                <CardHeader>
                    Form
                </CardHeader>
                <CardBody>
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <div className="grid md:grid-cols-3 grid-cols-1 gap-2">
                            <Input
                                className="md:col-span-3"
                                label={
                                    <div>Topic <span className="text-red-600">*</span></div>
                                }
                                startContent={<Gem size={16} className="text-gray-500 mb-0.5" />}
                                placeholder="Your topic here"
                                value={form.topic}
                                name="topic"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="bordered"
                                radius="sm"
                                labelPlacement="outside"
                                isInvalid={Boolean(touched.topic && formError?.topic)}
                                errorMessage={touched.topic ? formError?.topic : undefined}
                                classNames={{
                                    label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                    input: "md:text-sm text-xs"
                                }}
                            />
                            <Input
                                label={
                                    <div>Document Type</div>
                                }
                                startContent={<Workflow size={16} className="text-gray-500 mb-0.5" />}
                                placeholder="Ex: Educational Document"
                                value={form.document_type}
                                name="document_type"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="bordered"
                                radius="sm"
                                labelPlacement="outside"
                                isInvalid={Boolean(touched.document_type && formError?.document_type)}
                                errorMessage={touched.document_type ? formError?.document_type : undefined}
                                classNames={{
                                    label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                    input: "md:text-sm text-xs"
                                }}
                            />
                            <Input
                                label={
                                    <div>Target Audience</div>
                                }
                                startContent={<Gem size={16} className="text-gray-500 mb-0.5" />}
                                placeholder="Ex: General Audience"
                                value={form.target_audience}
                                name="target_audience"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="bordered"
                                radius="sm"
                                labelPlacement="outside"
                                isInvalid={Boolean(touched.target_audience && formError?.target_audience)}
                                errorMessage={touched.target_audience ? formError?.target_audience : undefined}
                                classNames={{
                                    label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                    input: "md:text-sm text-xs"
                                }}
                            />
                            <Input
                                label={
                                    <div>Language <span className="text-red-600">*</span></div>
                                }
                                startContent={<Languages size={16} className="text-gray-500 mb-0.5" />}
                                placeholder="Your language here"
                                value={form.language}
                                name="language"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="bordered"
                                radius="sm"
                                labelPlacement="outside"
                                isInvalid={Boolean(touched.language && formError?.language)}
                                errorMessage={touched.language ? formError?.language : undefined}
                                classNames={{
                                    label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                    input: "md:text-sm text-xs"
                                }}
                            />
                            <Textarea
                                className="md:col-span-3"
                                label={
                                    <div>Additional Instruction</div>
                                }
                                startContent={<FileText size={16} className="text-gray-500 mb-0.5" />}
                                placeholder="Your additional instruction here"
                                value={form.additional_instruction}
                                name="additional_instruction"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                variant="bordered"
                                radius="sm"
                                labelPlacement="outside"
                                isInvalid={Boolean(touched.additional_instruction && formError?.additional_instruction)}
                                errorMessage={touched.additional_instruction ? formError?.additional_instruction : undefined}
                                classNames={{
                                    label: "font-semibold text-base -mt-1 text-xs mt-0.5 opacity-80",
                                    input: "md:text-sm text-xs"
                                }}
                            />
                        </div>
                        <Button 
                            type="submit" 
                            color="primary" 
                            className="w-full" 
                            radius="sm" 
                            isLoading={isSubmitting}
                        >
                            Submit
                        </Button>
                    </form>
                </CardBody>
            </Card>
        </div>
    )
} 
