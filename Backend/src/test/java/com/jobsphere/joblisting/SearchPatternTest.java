package com.jobsphere.joblisting;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.regex.Pattern;

import org.junit.jupiter.api.Test;

/**
 * Lightweight test that needs no database.
 */
class SearchPatternTest {

	@Test
	void searchIsCaseInsensitiveAndLiteral() {
		Pattern p = Pattern.compile(Pattern.quote("C++"), Pattern.CASE_INSENSITIVE);
		assertTrue(p.matcher("Senior c++ developer").find());
	}
}
