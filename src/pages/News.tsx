// useEffect and useState from React
import { useEffect, useState } from "react";

// Layout
import AuthenticatedLayout from "@/layout/AuthenticatedLayout";

// Page interface
import type { NewsPostInterface } from "@/page-interfaces/NewsPostInterface";

// Components
import Modal from "@/components/modals/Modal";
import FormInput from "@/components/formfields/FormInput";
import FormTextarea from "@/components/formfields/FormTextarea";
import CancelButton from "@/components/buttons/CancelButton";
import SendButton from "@/components/buttons/SendButton";
import CreateButton from "@/components/buttons/CreateButton";
import DeleteButton from "@/components/buttons/DeleteButton";
import DownloadButton from "@/components/buttons/DownloadButton";
import styles from "@/components/template-pdf/StylePdf";

// React-pdf renderer
import { Page, Text, Document, PDFDownloadLink } from "@react-pdf/renderer";

function NewsPdf({ news }: { news: NewsPostInterface }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>News post: {news.title}</Text>

        <Text style={styles.meta}>
          Author: {news.author}
          {"\n"}
          Published: {news.publishedAt}
        </Text>

        <Text style={styles.text}>
          {news.description}
        </Text>
      </Page>
    </Document>
  );
}

function News() {
  
  // Search filter
  const [search, setSearch] = useState("");
  const [newsPosts, setNewsPosts] = useState<NewsPostInterface[]>([]);

  const filteredNews = newsPosts.filter((news) =>
    news.title.toLowerCase().includes(search.toLowerCase())
  );

  // Create news post
  const [selectedNews, setSelectedNews] = useState<NewsPostInterface | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const [errors, setErrors] = useState({
    title: "",
    author: "",
    description: ""
  });

  function handleCreateNews(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors = {
      title: "",
      author: "",
      description: ""
    };

    if (!newTitle.trim()) {
      newErrors.title = "News title is required.";
    }

    if (!newAuthor.trim()) {
      newErrors.author = "Author name is required.";
    }

    if (!newDescription.trim()) {
      newErrors.description = "Description is required.";
    }

    if (newErrors.title || newErrors.author || newErrors.description) {
      setErrors(newErrors);
      return;
    }

    setErrors({
      title: "",
      author: "",
      description: ""
    });

    const news: NewsPostInterface = {
      id: Date.now(),
      title: newTitle,
      author: newAuthor,
      publishedAt: new Date().toISOString().split("T")[0],
      description: newDescription,
    }

    const updated = [news, ...newsPosts];

    setNewsPosts(updated);
    setSelectedNews(news);
    setNewTitle("");
    setNewAuthor("");
    setNewDescription("");
    setIsCreateModalOpen(false);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }

  useEffect(() => {
    const stored = localStorage.getItem("newsPosts");

    if (stored) {
      const parsed: NewsPostInterface[] = JSON.parse(stored);

      setNewsPosts(parsed);

      if (parsed.length > 0) {
        setSelectedNews(parsed[0]);
      }
    }
  }, []);

  function closeCreateModal() {
    setNewTitle("");
    setNewAuthor("");
    setNewDescription("");

    setErrors({
      title: "",
      author: "",
      description: ""
    });

    setIsCreateModalOpen(false);
  }

  // Delete news post
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  function handleDeleteNews() {
    if (!selectedNews) return;

    const updated = newsPosts.filter(
      (news) => news.id !== selectedNews.id
    );

    setNewsPosts(updated);

    if (updated.length > 0) {
      setSelectedNews(updated[0]);
    } else {
      setSelectedNews(null);
      localStorage.removeItem("newsPosts");
    }

    setIsDeleteModalOpen(false);
  }

  useEffect(() => {
    if (newsPosts.length === 0) {
      localStorage.removeItem("newsPosts");
    } else {
      localStorage.setItem("newsPosts", JSON.stringify(newsPosts));
    }
  }, [newsPosts]);

  return (
    <AuthenticatedLayout title="News" className="icon-[tabler--news]">
      <section className="mx-auto max-w-6xl">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Left column 1/3 */}
          <div className="card bg-slate-200 text-base-100 lg:col-span-1">
            <div className="card-body">
              
              {/* Success message */}
              {success && (
                <div className="alert alert-success flex items-center gap-4" role="alert">
                  <span className="icon-[tabler--circle-check] shrink-0 size-6"></span>
                  <p>News post created.</p>
                </div>
              )}

              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <FormInput
                    id="Search"
                    type="text"
                    label="Search"
                    htmlFor="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <CreateButton onClick={() => setIsCreateModalOpen(true)}>Create news</CreateButton>
              </div>

              <div className="bg-slate-100 rounded mt-5 p-2 space-y-3 max-h-[350px] overflow-y-scroll">
                {filteredNews.length === 0 ? (
                  <p className="text-sm">No news found.</p>
                ) : (
                  filteredNews.map((news) => (
                    <button
                      key={news.id}
                      onClick={() => setSelectedNews(news)}
                      className={`w-full rounded-lg p-4 text-left duration-300 hover:bg-slate-400 ${
                        selectedNews?.id === news.id
                          ? "bg-slate-400"
                          : "bg-slate-300"
                      }`}
                    >
                      <span className="text-sm font-bold underline">{news.title}</span>
                      <br />
                      <span className="text-sm">
                        {news.author}, {news.publishedAt}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right column 2/3 */}
          <div className="card bg-slate-200 text-base-100 lg:col-span-2">
            <div className="card-body">
              <div>
                {selectedNews ? (
                  <div className="flex h-full flex-col">
                    <div className="flex-1 max-h-[350px] overflow-y-scroll">
                      <h2 className="mb-4 text-2xl font-bold">{selectedNews.title}</h2>

                      <div className="mb-4 text-sm">
                        <p><strong>Author:</strong> {selectedNews.author}
                        <br />
                        <strong>Published at:</strong> {selectedNews.publishedAt}</p>
                      </div>

                      <p className="whitespace-pre-line">{selectedNews.description}</p>
                    </div>

                    <div className="mt-6 mr-2 flex justify-end gap-2">
                      <PDFDownloadLink
                        document={<NewsPdf news={selectedNews} />}
                        fileName={`${selectedNews.title}.pdf`}
                      >
                        {({ loading }) => (
                          <DownloadButton>
                            {loading ? "Generating..." : "Download PDF"}
                          </DownloadButton>
                        )}
                      </PDFDownloadLink>

                      <DeleteButton onClick={() => setIsDeleteModalOpen(true)} className="btn-sm">Delete</DeleteButton>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-32 items-center justify-center text-center text-base-100">
                    <span>No news post available.<br />
                    Create at <strong className="mx-1">„+ Create news“</strong> your first post.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Modal open={isCreateModalOpen} title="Create news post" onClose={closeCreateModal}>
        <form className="space-y-2" onSubmit={handleCreateNews}>
          <FormInput
            id="NewsTitle"
            type="text"
            maxLength={250}
            label="News title (maximum 250 characters)*"
            htmlFor="NewsTitle"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            error={errors.title}
          />

          <FormInput
            id="AuthorName"
            type="text"
            maxLength={250}
            label="Author name (maximum 250 characters)*"
            htmlFor="AuthorName"
            value={newAuthor}
            onChange={(e) => setNewAuthor(e.target.value)}
            error={errors.author}
          />

          <FormTextarea
            id="Description"
            rows={8}
            maxLength={500}
            label="Description (maximum 500 characters)*"
            htmlFor="Description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="textarea-bordered max-h-36"
            error={errors.description}
          />

          <div className="flex justify-end gap-2">
            <CancelButton onClick={closeCreateModal} />
            <SendButton type="submit">Create</SendButton>
          </div>
        </form>
      </Modal>

      <Modal open={isDeleteModalOpen} title="Delete News" onClose={() => setIsDeleteModalOpen(false)}>
        <p className="mb-4 text-base-100">Are you sure to delete it?</p>

        <div className="flex justify-end gap-2">
          <CancelButton onClick={() => setIsDeleteModalOpen(false)} />
          <DeleteButton className="btn btn-error" onClick={handleDeleteNews}>Yes, delete it</DeleteButton>
        </div>
      </Modal>
    </AuthenticatedLayout>
  );
}

export default News;