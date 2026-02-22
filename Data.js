const jobListings = [
  {
    id: 1,
    company: "TCS",
    logo: "https://imgs.search.brave.com/bNR-fKKSqc9-X8NdxPy40X1d9QhMl-Dq-zAIruMXpig/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtbmV0c3RvcmFn/ZS5ncm93dy5pbi9z/dG9jay1hc3NldHMv/bG9nb3MyL1RDUy53/ZWJw",
    role: "Frontend Developer",
    type: "Full Time",
    level: "Junior",
    salary: "$28/hour",
    location: "Bengaluru, India",
    posted: "3 days ago"
  },
  {
    id: 2,
    company: "Infosys",
    logo: "https://imgs.search.brave.com/N7Sb3lOiUqBpxjG_w1iaTg1XIc_WrZQJaIGZTrzYIuE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2EzLzkw/L2ZlL2EzOTBmZTYy/MDI1NTY5ODk5MzNi/N2ZiZmFlOTIzZDFl/LmpwZw",
    role: "React Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$32/hour",
    location: "Hyderabad, India",
    posted: "2 days ago"
  },
  {
    id: 3,
    company: "Wipro",
    logo: "https://imgs.search.brave.com/uFiCiWscNOighNcyRhZHsod5rYC8AmboTGbFmc83qNw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjMv/MDEvV2lwcm8tTG9n/by01MDB4MjgxLmpw/Zw",
    role: "UI Engineer",
    type: "Full Time",
    level: "Junior",
    salary: "$26/hour",
    location: "Chennai, India",
    posted: "5 days ago"
  },
  {
    id: 4,
    company: "HCL Technologies",
    logo: "https://imgs.search.brave.com/CkJQN595bsqbXkhney56l_zbFmsuuX4Kk9wjsg978h8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9icmFu/ZGxvZ29zLm5ldC93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMi8w/NC9oY2xfdGVjaG5v/bG9naWVzLWxvZ28t/YnJhbmRsb2dvcy5u/ZXRfLTUxMng1MTIu/cG5n",
    role: "JavaScript Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$30/hour",
    location: "Noida, India",
    posted: "1 day ago"
  },
  {
    id: 5,
    company: "Tech Mahindra",
    logo: "https://imgs.search.brave.com/hWhh6f5BCYp34GZa4zXW5vv65s_l-SimozsR_73OoDU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuY2RubG9nby5j/b20vbG9nb3MvdC81/Ny90ZWNoLW1haGlu/ZHJhLnN2Zw",
    role: "Frontend Engineer",
    type: "Full Time",
    level: "Junior",
    salary: "$27/hour",
    location: "Pune, India",
    posted: "4 days ago"
  },
  {
    id: 6,
    company: "Accenture",
    logo: "https://imgs.search.brave.com/fHhC4C1x-FPYzKWsMkfZ-b7i7aWJFDw1kAKZFslQcXw/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIxLzEy/L0FjY2VudHVyZS1s/b2dvLXR1bWIuanBn",
    role: "UI/UX Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$35/hour",
    location: "Mumbai, India",
    posted: "6 days ago"
  },
  {
    id: 7,
    company: "IBM",
    logo: "https://imgs.search.brave.com/vTO5fZk3c7kKpyWPnGTTPcpnmCnY-4Xz4OOcv8GIA4o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wbmdo/ZHByby5jb20vd3At/Y29udGVudC90aGVt/ZXMvcG5naGRwcm8v/ZG93bmxvYWQvc29j/aWFsLW1lZGlhLWFu/ZC1icmFuZHMvaWJt/LWxvZ28ucG5n",
    role: "Frontend Engineer",
    type: "Full Time",
    level: "Senior",
    salary: "$45/hour",
    location: "Bengaluru, India",
    posted: "2 days ago"
  },
  {
    id: 8,
    company: "Capgemini",
    logo: "https://imgs.search.brave.com/cLK9fAvHL3UKKhW2v9EiwjiE20fkDlsgYK3qDKQomK0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/dHlwLnVzL2ZpbGUv/Y2FwZ2VtaW5pLnN2/Zw",
    role: "Angular Developer",
    type: "Full Time",
    level: "Junior",
    salary: "$29/hour",
    location: "Kolkata, India",
    posted: "3 days ago"
  },{
    id: 15,
    company: "Zoho",
    logo: "https://imgs.search.brave.com/mtmu2NjI58goZY_9LyWNRkrVbB69x6IZPt6BCVDEFoc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzYyLzkz/L2E5LzYyOTNhOThi/YmE1NTFlYzkyODQ3/ZDIxZGRlNGVmYzYw/LmpwZw",
    role: "JavaScript Developer",
    type: "Full Time",
    level: "Junior",
    salary: "$30/hour",
    location: "Chennai, India",
    posted: "4 days ago"
  },
  {
    id: 9,
    company: "Cognizant",
    logo: "https://imgs.search.brave.com/pvNQckgkT4Rh6sT3p52S4c2ykt1WBZNxH_PK7siyC9Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/d2lrLmNvbS9jb250/ZW50L3VwbG9hZHMv/aW1hZ2VzL3RfY29n/bml6YW50LTIwMjI4/MDU0LmxvZ293aWsu/Y29tLndlYnA",
    role: "React JS Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$33/hour",
    location: "Coimbatore, India",
    posted: "1 week ago"
  },
  {
    id: 10,
    company: "Oracle",
    logo: "https://imgs.search.brave.com/cxkiKDXlh1-w5FIDB-J0U1BSMFx235RA-R8Mtjh_-Oo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Z2VueHlzLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvT3JhY2xl/LUxvZ28ucG5n",
    role: "Frontend Developer",
    type: "Full Time",
    level: "Senior",
    salary: "$50/hour",
    location: "Hyderabad, India",
    posted: "3 days ago"
  },
  {
    id: 11,
    company: "Google",
    logo: "https://imgs.search.brave.com/qxn95_2tjfgzLDFsgePcSUXXR8IFOEYlYxu5EfdA93M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bG9nb21ha2VyLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/NS8wOC9Hb29nbGUt/TG9nby1IaXN0b3J5/LUV2b2x1dGlvbi1v/Zi1Hb29nbGVzLUlj/b25pYy1HLUxvZ28t/Ni0xMDI0eDU4Mi53/ZWJw",
    role: "UI Software Engineer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$70/hour",
    location: "Bengaluru, India",
    posted: "1 day ago"
  },
  {
    id: 12,
    company: "Microsoft",
    logo: "https://imgs.search.brave.com/WHlEEiW1lJiRZFulcHzPa_sc-9l2iXvLXkGqG-15-pE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDYv/ODkyLzY4Mi9zbWFs/bC9taWNyb3NvZnQt/bG9nby1pY29uLWVk/aXRvcmlhbC1mcmVl/LXZlY3Rvci5qcGc",
    role: "Frontend Engineer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$68/hour",
    location: "Hyderabad, India",
    posted: "2 days ago"
  },
  {
    id: 13,
    company: "Amazon",
    logo: "https://imgs.search.brave.com/UkOAf0mdwGmfjfuSEfnmZJUpIqnnlZEVY0Y4eOfjcyI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzQ0LzE1/LzU3LzQ0MTU1Nzk1/YzU5YjI3YWMyMWVk/ZTJkMmFjNjMyYzNj/LmpwZw",
    role: "Web Developer",
    type: "Full Time",
    level: "Junior",
    salary: "$40/hour",
    location: "Chennai, India",
    posted: "5 days ago"
  },
  {
    id: 14,
    company: "Meta",
    logo: "https://imgs.search.brave.com/vIXMhvwrO1IvlI6AQJuo5B3QGgHq-FwDpSg4OxlD_54/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
    role: "Frontend Engineer",
    type: "Full Time",
    level: "Junior",
    salary: "$65/hour",
    location: "Mumbai, India",
    posted: "5 days ago"
  },
  {
    id: 15,
    company: "Zoho",
    logo:"https://imgs.search.brave.com/mtmu2NjI58goZY_9LyWNRkrVbB69x6IZPt6BCVDEFoc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzYyLzkz/L2E5LzYyOTNhOThi/YmE1NTFlYzkyODQ3/ZDIxZGRlNGVmYzYw/LmpwZw",
    type: "Full Time",
    level: "Junior",
    salary: "$30/hour",
    location: "Chennai, India",
    posted: "4 days ago"
  }
];

export { jobListings };