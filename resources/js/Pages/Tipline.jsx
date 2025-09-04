import React, { useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function TipLine({ resolvedTips, inProgressTips, auth }) {
    const [activeTab, setActiveTab] = useState("in_progress");
    const [selectedTipId, setSelectedTipId] = useState(null);

    const {
        data: resolutionData,
        setData: setResolutionData,
        post: postResolution,
        processing: resolving,
        errors: resolutionErrors,
    } = useForm({
        resolutionComment: "",
    });

    const { data, setData, post, processing, errors, reset } = useForm({
        category: "",
        tip: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post("/tips", {
            onSuccess: () => {
                alert("Your anonymous tip has been submitted. Thank you.");
                reset();
            },
        });
    };

    const handleResolveSubmit = (e, tipId) => {
        e.preventDefault();
        postResolution(`/tips/${tipId}/resolve`, {
            data: {
                resolutionComment: resolutionData.resolutionComment,
            },
            onSuccess: () => {
                alert("Tip marked as resolved.");
                setResolutionData("resolutionComment", "");
                setSelectedTipId(null);
            },
        });
    };

    return (
        <AuthenticatedLayout
            auth={auth}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Tip Line
                    </h2>
                </div>
            }
        >
            <Head title="Anonymous Tip Line" />

            <div className="min-h-screen bg-gray-100 p-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
                        My Anonymous Tips
                    </h1>

                    {/* Tab Navigation */}
                    <div className="flex justify-center space-x-4 mb-6">
                        {["in_progress", "resolved", "add_tip"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => {
                                    setActiveTab(tab);
                                    setSelectedTipId(null);
                                }}
                                className={`py-2 px-4 rounded-lg font-medium transition-colors duration-300 ${
                                    activeTab === tab
                                        ? "bg-indigo-600 text-white shadow-lg"
                                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                            >
                                {tab === "in_progress"
                                    ? "In Progress"
                                    : tab === "resolved"
                                    ? "Resolved"
                                    : "+ Add a Tip"}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                        {activeTab === "in_progress" && (
                            <div>
                                <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                                    In Progress Tips
                                </h2>
                                {inProgressTips.length > 0 ? (
                                    <ul className="space-y-4">
                                        {inProgressTips.map((tip) => {
                                            const categoryColors = {
                                                general: {
                                                    bg: "bg-blue-50",
                                                    border: "border-blue-200",
                                                    text: "text-blue-800",
                                                },
                                                safety: {
                                                    bg: "bg-red-50",
                                                    border: "border-red-200",
                                                    text: "text-red-800",
                                                },
                                                hr: {
                                                    bg: "bg-yellow-50",
                                                    border: "border-yellow-200",
                                                    text: "text-yellow-800",
                                                },
                                                other: {
                                                    bg: "bg-purple-50",
                                                    border: "border-purple-200",
                                                    text: "text-purple-800",
                                                },
                                            };

                                            const colors = categoryColors[
                                                tip.category
                                            ] || {
                                                bg: "bg-gray-50",
                                                border: "border-gray-200",
                                                text: "text-gray-800",
                                            };

                                            return (
                                                <li
                                                    key={tip.id}
                                                    className={`p-4 rounded-md ${colors.bg} ${colors.border} border`}
                                                >
                                                    <p
                                                        className={`font-bold ${colors.text}`}
                                                    >
                                                        Category: {tip.category}
                                                    </p>
                                                    <p className="mt-2 text-gray-700">
                                                        {tip.tip}
                                                    </p>

                                                    <button
                                                        onClick={() => {
                                                            setSelectedTipId(
                                                                tip.id
                                                            );
                                                            setResolutionData(
                                                                "resolutionComment",
                                                                ""
                                                            );
                                                        }}
                                                        className="mt-4 inline-block px-4 py-2 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                                                    >
                                                        Mark as Resolved
                                                    </button>

                                                    {selectedTipId ===
                                                        tip.id && (
                                                        <form
                                                            onSubmit={(e) =>
                                                                handleResolveSubmit(
                                                                    e,
                                                                    tip.id
                                                                )
                                                            }
                                                            className="mt-4 space-y-2"
                                                        >
                                                            <textarea
                                                                rows="3"
                                                                placeholder="Enter resolution comment..."
                                                                value={
                                                                    resolutionData.resolutionComment
                                                                }
                                                                onChange={(e) =>
                                                                    setResolutionData(
                                                                        "resolutionComment",
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                                                            ></textarea>
                                                            {resolutionErrors.resolutionComment && (
                                                                <p className="text-sm text-red-600">
                                                                    {
                                                                        resolutionErrors.resolutionComment
                                                                    }
                                                                </p>
                                                            )}
                                                            <div className="flex space-x-2">
                                                                <button
                                                                    type="submit"
                                                                    disabled={
                                                                        resolving
                                                                    }
                                                                    className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700 disabled:opacity-50"
                                                                >
                                                                    {resolving
                                                                        ? "Resolving..."
                                                                        : "Submit Resolution"}
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setSelectedTipId(
                                                                            null
                                                                        )
                                                                    }
                                                                    className="text-sm text-gray-500 hover:underline"
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </div>
                                                        </form>
                                                    )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                ) : (
                                    <p className="text-gray-500 italic">
                                        No tips currently in progress.
                                    </p>
                                )}
                            </div>
                        )}

                        {activeTab === "resolved" && (
                            <div>
                                <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                                    Resolved Tips
                                </h2>
                                {resolvedTips.length > 0 ? (
                                    <ul className="space-y-4">
                                        {resolvedTips.map((tip) => (
                                            <li
                                                key={tip.id}
                                                className="p-4 rounded-md bg-green-50 border border-green-200"
                                            >
                                                <p className="font-bold text-green-800">
                                                    Category: {tip.category}
                                                </p>
                                                <p className="mt-2 text-gray-700">
                                                    {tip.tip}
                                                </p>
                                                <p className="mt-2 text-sm text-gray-600 italic">
                                                    Resolution:{" "}
                                                    {tip.resolution_comment ||
                                                        "No comment provided."}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-500 italic">
                                        No tips have been resolved yet.
                                    </p>
                                )}
                            </div>
                        )}

                        {activeTab === "add_tip" && (
                            <div className="py-8">
                                <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
                                    Add a New Tip
                                </h2>
                                <form onSubmit={submit} className="space-y-6">
                                    <div>
                                        <label
                                            htmlFor="category"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Tip Category
                                        </label>
                                        <div className="mt-1">
                                            <select
                                                id="category"
                                                name="category"
                                                value={data.category}
                                                onChange={(e) =>
                                                    setData(
                                                        "category",
                                                        e.target.value
                                                    )
                                                }
                                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            >
                                                <option value="">
                                                    Select a category...
                                                </option>
                                                <option value="general">
                                                    General
                                                </option>
                                                <option value="safety">
                                                    Safety Concern
                                                </option>
                                                <option value="hr">
                                                    HR / Conduct
                                                </option>
                                                <option value="other">
                                                    Other
                                                </option>
                                            </select>
                                        </div>
                                        {errors.category && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.category}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="tip"
                                            className="block text-sm font-medium text-gray-700"
                                        >
                                            Your Tip
                                        </label>
                                        <div className="mt-1">
                                            <textarea
                                                id="tip"
                                                name="tip"
                                                rows="5"
                                                value={data.tip}
                                                onChange={(e) =>
                                                    setData(
                                                        "tip",
                                                        e.target.value
                                                    )
                                                }
                                                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                                placeholder="Enter your tip here..."
                                            ></textarea>
                                        </div>
                                        {errors.tip && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {errors.tip}
                                            </p>
                                        )}
                                    </div>
                                    <div className="flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                                        >
                                            {processing
                                                ? "Submitting..."
                                                : "Submit Tip Anonymously"}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
