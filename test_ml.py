"""
Test the ML Analysis Engine offline without hitting the GitHub API limit.
"""
from app.schemas import RepoAnalysisResponse, CodeFile, ContributorInfo
from app.analysis_engine import run_full_analysis
import json

def test_ml_engine():
    mock_readme = """
    # CodeNavi
    CodeNavi is a next-generation repository analyzer. It fetches code files and uses AI 
    to summarize large documentation logic. The primary goal is to help developers instantly 
    understand unseen codebases. Built with FastAPI, Pydantic, and Transformers. Enjoy 
    exploring the architecture!
    """

    mock_code = [
        CodeFile(path="package.json", name="package.json", size_bytes=100, content='{"dependencies": {"react": "^18.0.0", "express": "^4.17"}}'),
        CodeFile(path="src/index.js", name="index.js", size_bytes=500, content="""
        // Start the application
        function startServer_now() {
            const app = express();
            app.listen(3000);
        }
        """),
        CodeFile(path="src/utils.py", name="utils.py", size_bytes=300, content='''
        # A utility function
        def do_something_useful():
            print("Hello")
        '''),
    ]

    repo = RepoAnalysisResponse(
        owner="test-owner",
        repo_name="test-repo",
        full_name="test-owner/test-repo",
        html_url="https://github.com/test/test",
        description="A great mock repo.",
        stars=150,
        open_issues=5,
        languages={"JavaScript": 15000, "Python": 5000},
        contributors=[ContributorInfo(username="dev1", profile_url="", avatar_url="", contributions=10)],
        readme_content=mock_readme,
        code_files=mock_code,
        updated_at="2026-03-20T12:00:00Z" # recent
    )

    print("Running ML analysis. First time will download/load the BART model...")
    result = run_full_analysis(repo)

    print("\n=== AI Summary ===")
    print(result.ml_analysis.ai_summary)

    print("\n=== Tech Stack ===")
    print(json.dumps([f.model_dump() for f in result.ml_analysis.tech_stack.frameworks], indent=2))
    print("Inferred tools:", result.ml_analysis.tech_stack.inferred_tools)

    print("\n=== Code Quality ===")
    print("Score:", result.ml_analysis.code_quality.overall, "Grade:", result.ml_analysis.code_quality.grade)
    print("Details:", json.dumps(result.ml_analysis.code_quality.details, indent=2))

    print("\n=== Complexity ===")
    print("Total Files Evaluated:", result.ml_analysis.complexity.total_files)

    print("\n=== Health Score ===")
    print("Score:", result.ml_analysis.health_score.score, "Grade:", result.ml_analysis.health_score.grade)


if __name__ == "__main__":
    test_ml_engine()
