const SearchForm = document.getElementById('SearchForm');
const SearchInput = document.getElementById('SearchInput');
const SearchResults = document.getElementById('SearchResults');
let cached = null;

SearchForm.addEventListener('submit', function(event)
{
	event.preventDefault();
	const query = SearchInput.value.trim();
	if (query === '')
	{
		return;
	}
	SearchResults.innerHTML = '';
	mySearchFunction(query);
});

async function mySearchFunction(searchText)
{
	
	if(!cached)
	{
		const response = await fetch('/search-index.json');
		cached = await response.json();
    }
	const results = cached.filter(page => page.keywords.some(kw => kw.includes(searchText)));
	if(results.length > 0)
	{
		results.forEach(page => {
			const li = document.createElement('li');
			li.innerHTML = `<a href="${page.url}">${page.title}</a>`;
			SearchResults.appendChild(li);
		});
	}
	else
	{
		SearchResults.innerHTML = '<li>Ничего не найдено</li>';
	}
	SearchResults.classList.add('open');
}
