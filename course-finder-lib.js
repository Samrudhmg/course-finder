/**
 * @typedef {"Jan"|"Feb"|"Mar"|"Apr"|"May"|"Jun"|"Jul"|"Aug"|"Sep"|"Oct"|"Nov"|"Dec"|"Spring"|"Summer"|"Fall"|"Winter"} Intake
 */

/**
 * @typedef {Object} RequestFilters
 *
 * Required filters:
 * @property {Intake[]} intake
 * @property {string|number} year
 * @property {number} studentNationalityId
 * @property {number[]} country
 *
 * Optional filters:
 * @property {number=} studentHighestQualification
 * @property {number=} studentEducationCountry
 * @property {number=} studentSecondaryEducationCountry
 * @property {number=} student12GradingSystem
 * @property {number=} studentUgGradingSystem
 * @property {number=} studentSseGrade
 *
 * @property {"ielts"|"toefl"|"pte"|"det"|"dont-have"|"provide-later"=} studentEnglishExam
 * @property {"sat"|"act"|"gre"|"gmat"=} studentOtherExam
 *
 * @property {number=} tuitionFeeMin
 * @property {number=} tuitionFeeMax
 * @property {"above-100000"=} tuitionFeeDiscrete
 */

export const COUNTRY_MAP = {
  1: "Afghanistan",
  2: "Albania",
  3: "Algeria",
  4: "American Samoa",
  5: "Andorra",
  6: "Angola",
  7: "Anguilla",
  8: "Antarctica",
  9: "Antigua and Barbuda",
  10: "Argentina",
  // ...
  38: "Canada",
  80: "Germany",
  99: "India",
  103: "Ireland",
  107: "Japan",
  149: "Nepal",
  153: "New Zealand",
  192: "Singapore",
  205: "Sweden",
  224: "United Arab Emirates",
  225: "United Kingdom",
  226: "United States",
  239: "Zimbabwe",
};

// Program level filter removed - fetching all program levels

export const ENGLISH_EXAM_MAP = {
  "dont-have": "I don't have this",
  "provide-later": "I will provide this later",
  "ielts": "IELTS",
  "toefl": "TOEFL",
  "pte": "PTE",
  "det": "DET",
};

export const OTHER_EXAM_MAP = {
  sat: "SAT",
  act: "ACT",
  gre: "GRE",
  gmat: "GMAT",
};

export const GRADE_12_SYSTEM_MAP = {
  100: "Out of 100",
  45: "Out of 45",
  10: "Out of 10",
  7: "Out of 7",
  5: "Out of 5",
  4: "Out of 4",
};

export const UG_GRADE_SYSTEM_MAP = {
  100: "Out of 100",
  10: "Out of 10",
  7: "Out of 7",
  5: "Out of 5",
  4: "Out of 4",
};

export const SSE_GRADE_MAP = {
  100: "80 and above",
  79: "70 - 79",
  69: "60 - 69",
  59: "50 - 59",
  49: "40 - 49",
  39: "39 and below",
};

export const TUITION_FEE_MAP = {
  "above-100000": "Above 100,000",
};

export class CourseFinder {
  baseURL = "https://api.coursefinder.ai/cf/v3/search-program/courses";
 
  constructor(props) {
    this.headers = {
      authorization: `Bearer ${props.token}`,
      "x-userid": "6f2e063c-9c80-4adc-ae2d-55c96616ea6d",
      accept: "application/json, text/plain, */*",
      "accept-language": "en-US,en;q=0.9,en-IN;q=0.8",
      "content-type": "application/json",
      priority: "u=1, i",
      "sec-ch-ua":
        '"Not:A-Brand";v="99", "Microsoft Edge";v="145", "Chromium";v="145"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": '"Windows"',
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-site",
      Referer: "https://app.coursefinder.ai/",
    };
  }


  /**
   * Builds request body for CourseFinder search API
   *
   * @param {RequestFilters} filters
   *
   * @returns {{
   *   filters: Record<string, any>
   * }}
   */
  async searchCourses(filters) {
    const apiFilters = {
      intake: filters.intake,
      year: String(filters.year),
      "student-nationality-id": filters.studentNationalityId,
      country: filters.country,
    };

    // Optional numeric filters
    if (filters.studentHighestQualification != null)
      apiFilters["student-highest-qualification"] =
        filters.studentHighestQualification;

    if (filters.studentEducationCountry != null)
      apiFilters["student-education-country"] = filters.studentEducationCountry;

    if (filters.studentSecondaryEducationCountry != null)
      apiFilters["student-secondary-education-country"] =
        filters.studentSecondaryEducationCountry;

    if (filters.student12GradingSystem != null)
      apiFilters["student-12-grading-system"] = filters.student12GradingSystem;

    if (filters.studentUgGradingSystem != null)
      apiFilters["student-ug-grading-system"] = filters.studentUgGradingSystem;

    if (filters.studentSseGrade != null)
      apiFilters["student-sse-grade"] = filters.studentSseGrade;

    // Exams
    if (filters.studentEnglishExam)
      apiFilters["student-english-proficiency-exam"] =
        filters.studentEnglishExam;

    if (filters.studentOtherExam)
      apiFilters["student-other-exam"] = filters.studentOtherExam;

    // Tuition fee
    if (filters.tuitionFeeMin != null)
      apiFilters["refine-tuition-fee-min"] = filters.tuitionFeeMin;

    if (filters.tuitionFeeMax != null)
      apiFilters["refine-tuition-fee-max"] = filters.tuitionFeeMax;

    if (filters.tuitionFeeDiscrete)
      apiFilters["refine-tuition-fee-discrete-values"] =
        filters.tuitionFeeDiscrete;

    const requestBody = { filters: apiFilters };

    return fetch(this.baseURL, {
      method: "POST",
      headers: this.headers,
      body: JSON.stringify(requestBody),
    }).then((res) => res.json());
  }
}