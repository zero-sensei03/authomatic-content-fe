import { Button, Modal, ModalBody, ModalContent } from "@heroui/react";
import { BiInfoCircle } from "react-icons/bi";

interface Props {
    isOpen: boolean;
    isLoading: boolean;
    text?: string;
    onClose: () => void;
    confirmAction: () => void | Promise<void>;
}

const ConfirmAlert = ({
    isOpen,
    onClose,
    isLoading,
    text = "Are you sure you want to delete this data? This action cannot be undone.",
    confirmAction,
}: Props) => {
    return (
        <Modal
            backdrop="blur"
            isOpen={isOpen}
            onClose={onClose}
            isDismissable={!isLoading}
            hideCloseButton
        >
            <ModalContent>
                <ModalBody className="flex flex-col gap-y-5 p-8">
                    <BiInfoCircle
                        size={90}
                        className="text-primary text-center w-full animate-bounce"
                    />

                    <p className="text-center text-primary font-semibold">
                        {text}
                    </p>

                    <div className="flex justify-center items-center w-full gap-x-5">
                        <Button
                            variant="bordered"
                            className="hover:bg-primary active:bg-primary border-primary text-primary hover:text-white active:text-white font-semibold w-1/2"
                            isDisabled={isLoading}
                            onPress={onClose}
                        >
                            Cancel
                        </Button>

                        <Button
                            className="bg-danger text-white font-semibold w-1/2"
                            isLoading={isLoading}
                            isDisabled={isLoading}
                            onPress={confirmAction}
                        >
                            Delete
                        </Button>
                    </div>
                </ModalBody>
            </ModalContent>
        </Modal>
    );
};

export default ConfirmAlert;