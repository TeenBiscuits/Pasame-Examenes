import {
	type Ref,
	useEffect,
	useId,
	useImperativeHandle,
	useRef,
	useState,
} from "react";
import { Book, BranchUp, Envelope, PlusCircle2, SadSquare } from "reicon-react";
import { useT } from "../i18n/hooks";
import {
	closeDialog,
	showDialog,
	useDialogClose,
	useDialogDismiss,
} from "../lib/dialog";

import { track } from "../lib/umami";
import { compactModalDialogClass, ModalActionLink, ModalHeader } from "./Modal";

interface RequestedSubject {
	title: string;
	courseCode: string;
	initialism: string;
}

export interface AddSubjectModalHandle {
	open: (subject?: RequestedSubject) => void;
	close: () => void;
}

interface AddSubjectModalProps {
	onClose: () => void;
	ref: Ref<AddSubjectModalHandle>;
}

function AddSubjectDialog({
	dialogRef,
	subject,
	openRequest,
	onCloseComplete,
}: {
	dialogRef: Ref<HTMLDialogElement>;
	subject: RequestedSubject | undefined;
	openRequest: number;
	onCloseComplete: () => void;
}) {
	const t = useT();
	const titleId = useId();
	const closeMethodRef = useRef<"x" | "backdrop" | "esc">("backdrop");
	const internalRef = useRef<HTMLDialogElement>(null);

	useImperativeHandle(
		dialogRef,
		() => internalRef.current as HTMLDialogElement,
	);

	useEffect(() => {
		if (openRequest > 0) showDialog(internalRef.current);
	}, [openRequest]);

	useDialogDismiss(internalRef, (method) => {
		closeMethodRef.current = method;
	});
	useDialogClose(internalRef, () => {
		track("modal_close", {
			modal: "add_subject",
			method: closeMethodRef.current,
		});
		onCloseComplete();
	});

	const issueUrl = subject
		? `${t.addSubject.openIssueUrl}&${new URLSearchParams({
				title: `[Nueva Asignatura] ${subject.title}`,
				"subject-name": subject.title,
				"course-code": subject.courseCode,
				degree: "Grao en Enxeñaría Informática",
			})}`
		: t.addSubject.openIssueUrl;
	const Icon = subject ? SadSquare : Book;

	return (
		<dialog
			ref={internalRef}
			closedby="any"
			className={`${compactModalDialogClass} p-6`}
			aria-labelledby={titleId}
		>
			<ModalHeader
				titleId={titleId}
				closeLabel={t.addSubject.close}
				onClose={() => {
					closeMethodRef.current = "x";
					closeDialog(internalRef.current);
				}}
			>
				<Icon className="size-5 shrink-0" aria-hidden="true" />
				{subject
					? t.addSubject.unavailableTitle.replace(
							"{subject}",
							subject.initialism || subject.title,
						)
					: t.addSubject.title}
			</ModalHeader>

			{subject && (
				<p className="text-fg-secondary mb-4 text-sm">
					{t.addSubject.unavailablePrompt}
				</p>
			)}
			<div className="space-y-2.5">
				<ModalActionLink
					href={issueUrl}
					target="_blank"
					rel="noopener noreferrer"
					icon={<PlusCircle2 className="size-5" aria-hidden="true" />}
					iconClassName="bg-accent-light text-accent-fg"
					title={t.addSubject.openIssue}
					description={t.addSubject.openIssueDesc}
					className="border-accent-border bg-accent-light/60 hover:border-accent hover:bg-accent-light"
					onClick={() => track("add_subject_open_issue")}
				/>

				<ModalActionLink
					href="https://github.com/TeenBiscuits/Pasame-Examenes/blob/main/CONTRIBUTING.md"
					target="_blank"
					rel="noopener noreferrer"
					icon={<BranchUp className="size-5" aria-hidden="true" />}
					iconClassName="bg-contribute-bg text-contribute-fg"
					title={t.addSubject.contribute}
					description={t.addSubject.contributeDesc}
					className="border-contribute-border bg-contribute-bg hover:border-contribute-hover-border hover:bg-contribute-hover-bg"
					onClick={() => track("add_subject_contribute")}
				/>

				<ModalActionLink
					href={
						subject
							? `mailto:pablo.portas@udc.es?subject=${encodeURIComponent(subject.title)}`
							: "mailto:pablo.portas@udc.es"
					}
					icon={<Envelope className="size-5" aria-hidden="true" />}
					iconClassName="bg-surface text-fg-secondary"
					title={t.addSubject.email}
					description="pablo.portas@udc.es"
					className="border-border bg-surface/60 hover:border-accent hover:bg-surface"
					onClick={() => track("add_subject_email")}
				/>
			</div>
		</dialog>
	);
}

function AddSubjectModal({ onClose, ref }: AddSubjectModalProps) {
	const [mounted, setMounted] = useState(false);
	const [openRequest, setOpenRequest] = useState(0);
	const [subject, setSubject] = useState<RequestedSubject>();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useImperativeHandle(ref, () => ({
		open: (requestedSubject) => {
			if (requestedSubject) setSubject(requestedSubject);
			setMounted(true);
			setOpenRequest((current) => current + 1);
		},
		close: () => closeDialog(dialogRef.current),
	}));

	if (!mounted) return null;

	return (
		<AddSubjectDialog
			dialogRef={dialogRef}
			subject={subject}
			openRequest={openRequest}
			onCloseComplete={() => {
				setSubject(undefined);
				setMounted(false);
				onClose();
			}}
		/>
	);
}

export default AddSubjectModal;
