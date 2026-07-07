import type { WorkersAIModelsSchema } from "~/schemas";
import type { ModelCardData, ResolvedModel } from "~/util/model-types";
import { getModelAuthor } from "~/util/model-helpers";
import { authorData } from "./data";

type ModelType = WorkersAIModelsSchema | ResolvedModel | ModelCardData;

const ModelInfo = ({ model }: { model: ModelType }) => {
	// If the model object already has a pre-calculated display name (from ModelCatalog),
	// use it. Otherwise, look it up on the fly (for ModelDetailPage).
	const author =
		"authorDisplayName" in model
			? (model.authorDisplayName as string)
			: (authorData[getModelAuthor(model.name)]?.name ??
				getModelAuthor(model.name));

	// Hosting is now surfaced as a badge by ModelBadges, so it is intentionally
	// omitted here to avoid duplicating the same string on every card.
	return (
		<span className="mt-2 block! leading-5 text-gray-400">
			{model.task.name} • {author}
		</span>
	);
};

export default ModelInfo;
