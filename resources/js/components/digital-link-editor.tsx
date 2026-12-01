import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { useId, useState, type ChangeEvent } from "react";

type DigitalLinkEditorProps = {
    content: string;
    onChange: (content: string) => void;
};

export default function DigitalLinkEditor({
    content,
    onChange,
}: DigitalLinkEditorProps) {
    const uploadInputId = useId();
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState("");

    const editor = useEditor({
        extensions: [
            StarterKit,
            Image,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    target: "_blank",
                    rel: "noopener noreferrer",
                },
            }),
        ],
        content,
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    if (!editor) {
        return <div>Memuat editor...</div>;
    }

    const buttonStyle = (active = false) => ({
        padding: "8px 12px",
        border: "1px solid #CBD5E1",
        borderRadius: "6px",
        backgroundColor: active ? "#DBEAFE" : "#FFFFFF",
        color: active ? "#1D4ED8" : "#334155",
        fontSize: "13px",
        fontWeight: 600 as const,
        cursor: "pointer",
        opacity: uploading ? 0.6 : 1,
    });

    const addLink = () => {
        const url = window.prompt("Masukkan URL tautan:");

        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    };

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => {
                if (typeof reader.result === "string") {
                    resolve(reader.result);
                } else {
                    reject(new Error("Gagal membaca gambar."));
                }
            };

            reader.onerror = () =>
                reject(new Error("Gagal membaca file gambar."));

            reader.readAsDataURL(file);
        });
    };

    const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
        const input = event.currentTarget;
        const file = input.files?.[0];

        if (!file) return;

        setUploadError("");

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            setUploadError("Format gambar harus JPG, PNG, atau WEBP.");
            input.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setUploadError("Ukuran gambar maksimal 5 MB.");
            input.value = "";
            return;
        }

        setUploading(true);

        try {
            const imageData = await fileToBase64(file);

            const csrfToken = document
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute("content");

            const response = await fetch("/digital-links/upload-image", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "X-Requested-With": "XMLHttpRequest",
                    ...(csrfToken ? { "X-CSRF-TOKEN": csrfToken } : {}),
                },
                body: JSON.stringify({
                    image_data: imageData,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                const message = result.errors
                    ? Object.values(result.errors).flat().join(" ")
                    : result.message;

                throw new Error(
                    message || `Upload gagal. HTTP ${response.status}.`,
                );
            }

            if (!result.url) {
                throw new Error("URL gambar tidak ditemukan.");
            }

            editor
                .chain()
                .focus()
                .setImage({
                    src: result.url,
                })
                .run();
        } catch (error) {
            setUploadError(
                error instanceof Error
                    ? error.message
                    : "Terjadi kesalahan saat mengunggah gambar.",
            );
        } finally {
            setUploading(false);
            input.value = "";
        }
    };

    return (
        <div
            style={{
                border: "1px solid #CBD5E1",
                borderRadius: "10px",
                overflow: "hidden",
                backgroundColor: "#FFFFFF",
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "7px",
                    padding: "12px",
                    backgroundColor: "#F8FAFC",
                    borderBottom: "1px solid #E2E8F0",
                }}
            >
                <button
                    type="button"
                    style={buttonStyle(editor.isActive("bold"))}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    Bold
                </button>

                <button
                    type="button"
                    style={buttonStyle(editor.isActive("italic"))}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    Italic
                </button>

                <button
                    type="button"
                    style={buttonStyle(
                        editor.isActive("heading", { level: 2 }),
                    )}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 2 }).run()
                    }
                >
                    Heading
                </button>

                <button
                    type="button"
                    style={buttonStyle(editor.isActive("bulletList"))}
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                >
                    Bullet List
                </button>

                <button
                    type="button"
                    style={buttonStyle(editor.isActive("orderedList"))}
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                >
                    Numbered List
                </button>

                <button
                    type="button"
                    style={buttonStyle(editor.isActive("link"))}
                    onClick={addLink}
                >
                    Link
                </button>

                <label
                    htmlFor={uploadInputId}
                    style={{
                        ...buttonStyle(),
                        display: "inline-flex",
                        alignItems: "center",
                        cursor: uploading ? "not-allowed" : "pointer",
                    }}
                >
                    {uploading ? "Mengunggah..." : "Upload Image"}
                </label>

                <input
                    id={uploadInputId}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={uploading}
                    onChange={handleImageUpload}
                    style={{
                        position: "absolute",
                        width: "1px",
                        height: "1px",
                        padding: 0,
                        margin: "-1px",
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        border: 0,
                    }}
                />

                <button
                    type="button"
                    style={buttonStyle()}
                    onClick={() => editor.chain().focus().undo().run()}
                    disabled={!editor.can().undo()}
                >
                    Undo
                </button>

                <button
                    type="button"
                    style={buttonStyle()}
                    onClick={() => editor.chain().focus().redo().run()}
                    disabled={!editor.can().redo()}
                >
                    Redo
                </button>
            </div>

            {uploadError && (
                <p
                    style={{
                        color: "#DC2626",
                        fontSize: "13px",
                        padding: "10px 14px",
                        margin: 0,
                    }}
                >
                    {uploadError}
                </p>
            )}

            <EditorContent editor={editor} className="digital-editor-content" />
        </div>
    );
}
